/* Carries requests from the guest page to the reception page and the answers back. No AI, no secrets.
   Each reception link has a private key. The guest's QR code only holds the room number, which is made from that key
   and cannot be turned back into it, so a guest can never open or act as reception.
   A guest receives only what is about their own requests. A room is erased 12 hours after its last use. */
import { DurableObject } from "cloudflare:workers";

const KEEP = 12 * 3600e3, MAX_EVENTS = 500, MAX_SIZE = 6000, MAX_SOCKETS = 40, PER_MINUTE = 40;
const ALLOWED = { guest: ["request"], desk: ["state", "answer", "lang", "reset"] };
export async function roomOf(key) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("kodedesk:" + key)));
  return [...h.slice(0, 8)].map(x => x.toString(16).padStart(2, "0")).join("");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), q = url.searchParams, room = q.get("room") || "", role = q.get("role");
    if (url.pathname === "/") return new Response("KODEDESK link: working\n");
    if (url.pathname !== "/room") return new Response("Not found", { status: 404 });
    if (request.headers.get("Upgrade") !== "websocket") return new Response("WebSocket only", { status: 426 });
    if (!env.ORIGINS.split(",").includes(request.headers.get("Origin"))) return new Response("Not allowed", { status: 403 });
    if (!/^[0-9a-f]{16}$/.test(room) || !ALLOWED[role]) return new Response("Bad request", { status: 400 });
    if (role === "guest" && !/^[\w-]{8,40}$/.test(q.get("guest") || "")) return new Response("Bad request", { status: 400 });
    if (role === "desk" && (await roomOf(q.get("key") || "")) !== room) return new Response("Wrong key", { status: 403 });
    return env.ROOMS.get(env.ROOMS.idFromName(room)).fetch(request);
  }
};

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.sql = ctx.storage.sql; this.recent = new Map(); this.tables();
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }
  tables() { this.sql.exec("CREATE TABLE IF NOT EXISTS log (seq INTEGER PRIMARY KEY AUTOINCREMENT, cid TEXT UNIQUE, ts INTEGER, type TEXT, guest TEXT, data TEXT)"); }
  async fetch(request) {
    const q = new URL(request.url).searchParams, role = q.get("role"), guest = role === "guest" ? q.get("guest") : "";
    if (this.ctx.getWebSockets().length >= MAX_SOCKETS) return new Response("Full", { status: 503 });
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server); server.serializeAttachment({ role, guest });
    const last = this.sql.exec("SELECT COALESCE(MAX(seq), 0) AS n FROM log").one().n;
    let after = Math.max(0, parseInt(q.get("after"), 10) || 0); if (after > last) after = 0;      // the room was erased meanwhile
    server.send(JSON.stringify({ hello: true, after }));
    for (const row of this.sql.exec("SELECT * FROM log WHERE seq > ? ORDER BY seq", after)) this.give(server, { role, guest }, row);
    return new Response(null, { status: 101, webSocket: client });
  }
  /* guest "" on an event means that it is for everybody in the room */
  give(ws, who, row) {
    if (who.role === "guest" && row.guest && row.guest !== who.guest) return;
    try { ws.send(JSON.stringify({ seq: row.seq, cid: row.cid, ts: row.ts, type: row.type, guest: row.guest, data: JSON.parse(row.data) })); } catch { /* it has just closed */ }
  }
  async webSocketMessage(ws, text) {
    const who = ws.deserializeAttachment(); let m;
    if (typeof text !== "string" || text.length > MAX_SIZE) return ws.close(1009, "too long");
    try { m = JSON.parse(text); } catch { return; }
    if (!m || !ALLOWED[who.role].includes(m.type) || typeof m.cid !== "string" || m.cid.length > 60 || typeof m.data !== "object") return;
    const known = [...this.sql.exec("SELECT * FROM log WHERE cid = ?", m.cid)][0];                 // sent twice after a lost connection
    if (known) return this.give(ws, who, known);
    const minute = Math.floor(Date.now() / 6e4), id = minute + who.role + who.guest, n = (this.recent.get(id) || 0) + 1;
    if (this.recent.size > 200) this.recent.clear(); this.recent.set(id, n); if (n > PER_MINUTE) return;
    if (m.type === "reset") this.sql.exec("DELETE FROM log");
    if (m.type === "lang") this.sql.exec("DELETE FROM log WHERE type = 'lang'");
    if (this.sql.exec("SELECT COUNT(*) AS n FROM log").one().n >= MAX_EVENTS) return;
    const guest = who.role === "guest" ? who.guest : ["reset", "lang"].includes(m.type) ? "" : String(m.guest || "none").slice(0, 40);
    const row = this.sql.exec("INSERT INTO log (cid, ts, type, guest, data) VALUES (?, ?, ?, ?, ?) RETURNING *", m.cid, Date.now(), m.type, guest, JSON.stringify(m.data)).one();
    for (const s of this.ctx.getWebSockets()) this.give(s, s.deserializeAttachment(), row);
    await this.ctx.storage.setAlarm(Date.now() + KEEP);
  }
  webSocketClose(ws) { try { ws.close(); } catch { /* already closed */ } }
  webSocketError() {}
  async alarm() { await this.ctx.storage.deleteAll(); this.tables(); }
}
