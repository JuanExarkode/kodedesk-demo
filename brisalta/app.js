"use strict";
(() => {
const H = window.HOTEL, T = window.TEXTS, D = window.DESK;
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ICONS = {
  wifi: "M4 10a12 12 0 0 1 16 0M7 13.5a7.5 7.5 0 0 1 10 0M10 17a3 3 0 0 1 4 0", cup: "M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M9 3v3M13 3v3",
  clock: "M12 7v5l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0", pool: "M3 17c2 0 2-1.5 4.5-1.5S10 17 12 17s2-1.5 4.500-1.500S19 17 21 17M3 21c2 0 2-1.500 4.500-1.500S10 21 12 21s2-1.500 4.500-1.500S19 21 21 21M8 13V5.500a2 2 0 0 1 4 0M16 13V5.500a2 2 0 0 1 4 0M8 9h8",
  pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5", bed: "M3 19V6M3 15h18v4M21 15v-2a4 4 0 0 0-4-4h-6v6M7 12a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3",
  dish: "M3 18h18M5 15a7 7 0 0 1 14 0zM12 8V6", table: "M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 21v-7M17 14c-2 0-3-2-3-5s1-6 3-6v11", car: "M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2.500M17 16v2.500M7.500 14h.01M16.500 14h.01",
  go: "M9 6l6 6-6 6", back: "M15 5l-7 7 7 7", send: "M12 19V5M6 11l6-6 6 6", mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM5.500 12a6.500 6.500 0 0 0 13 0M12 18.500V21", x: "M6 6l12 12M18 6L6 18", ok: "M5 12.500l4.500 4.500L19 7.500", bell: "M4 17h16M6 17a6 6 0 0 1 12 0M12 11V8M10 8h4"
};
const icon = n => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS(s.namespaceURI, "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", ICONS[n]); s.append(p); return s; };
const now = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", hour12: false });

const wanted = new URLSearchParams(location.search).get("lang");
let desk = D[wanted] ? wanted : "es", lang = desk, t = T[lang];
let requests = [], nextId = 1, history = [], waiting = null;
let session = null, mode = null, opening = null, run = 0;

/* ---------- guest page ---------- */
document.documentElement.style.setProperty("--photo", `url("${new URL(H.photo, location.href)}")`);
document.querySelectorAll("[data-name]").forEach(e => e.textContent = H.name);
document.querySelectorAll("[data-town]").forEach(e => e.textContent = H.town);
$("back").append(icon("back")); $("send").append(icon("send")); $("mic").append(icon("mic"));

for (const code of ["es", "en", "fr"]) {
  const b = el("button", "", T[code].lang); b.type = "button"; b.lang = code; b.append(icon("go"));
  b.onclick = () => choose(code); $("langs").append(b);
}
/* information sheet over the guest page */
let from = null;
function sheet(title, nodes, opener) { from = opener; $("shT").textContent = title; $("shB").replaceChildren(...nodes); $("sheet").hidden = false; $("shB").scrollTop = 0; $("shX").focus({ preventScroll: true }); }
function shut() { if ($("sheet").hidden) return; $("sheet").hidden = true; if (from) from.focus({ preventScroll: true }); }
function ask(label, say) { const b = el("button", "go", label); b.type = "button"; b.onclick = () => write(say); return b; }
$("shX").append(icon("x")); $("shX").onclick = shut;
$("sheet").onclick = e => { if (e.target === $("sheet")) shut(); };
addEventListener("keydown", e => { if (e.key === "Escape") shut(); });
$("offers").onclick = () => sheet(t.offer, H.offers[lang].map(([src, name, text, say]) => { const d = el("div", "deal"), i = el("img"); i.src = src; i.alt = ""; d.append(i, el("b", "", name), el("p", "", text), ask(t.book, say)); return d; }), $("offers"));
function show(name) {
  shut();
  for (const s of ["lang", "home", "chat"]) $("s-" + s).hidden = s !== name;
  $("bar").hidden = name === "lang"; $("talkto").hidden = name !== "home";
}
function choose(code) {
  lang = code; t = T[code]; $("phone").lang = code;
  $("welcome").textContent = t.welcome;
  $("change").textContent = t.lang; $("change").setAttribute("aria-label", t.change);
  $("cTitle").textContent = t.title; $("cSub").textContent = t.sub; $("hang").textContent = t.hang;
  $("msg").placeholder = t.placeholder; $("msg").setAttribute("aria-label", t.placeholder);
  $("send").setAttribute("aria-label", t.send); $("mic").setAttribute("aria-label", t.talk); $("back").setAttribute("aria-label", t.back);
  $("talkto").textContent = t.talkTo; $("shX").setAttribute("aria-label", t.close);
  $("offers").replaceChildren(el("b", "", t.offer), el("span", "", t.offerSub));
  $("tiles").replaceChildren(...H.info[code].map(([ic, name, line, text, label, say]) => {
    const b = el("button"); b.type = "button"; b.append(icon(ic), el("b", "", name), el("span", "", line));
    b.onclick = () => sheet(name, [...text.map(x => el("p", "", x)), ask(label, say)], b); return b;
  }));
  if (!history.length) $("msgs").replaceChildren(el("div", "m a", t.hello));
  show("home");
}
$("change").onclick = () => { close(); show("lang"); };
$("back").onclick = () => show("home");

function bubble(cls, text) { const b = el("div", "m " + cls, text); $("msgs").append(b); $("msgs").scrollTop = 1e9; return b; }
function card(cls, ic, title, sub) { const b = el("div", "m r " + cls), box = el("div"); box.append(el("span", "", title)); if (sub) box.append(el("em", "", sub)); b.append(icon(ic), box); $("msgs").append(b); $("msgs").scrollTop = 1e9; return b; }
function wait(on) {
  if (waiting) { waiting.remove(); waiting = null; }
  if (on) { waiting = bubble("a"); const d = el("span", "dots"); d.append(el("i"), el("i"), el("i")); waiting.append(d); }
}

/* ---------- conversation with the ElevenLabs agent ---------- */
function open(kind) {
  if (session && mode === kind) return Promise.resolve(session);
  if (opening && mode === kind) return opening;
  close();
  mode = kind;
  const mine = ++run, live = () => mine === run;
  const options = {
    agentId: H.agentId, connectionType: "websocket",
    overrides: { agent: { language: lang } },
    clientTools: { notify_reception: p => { if (live()) receive(p || {}); return "Delivered to reception."; } },
    onMessage: m => {
      if (!live() || !m.message) return;
      const guest = (m.role || m.source) === "user";
      if (guest) { if (mode === "voice") { if (!speaking) heard(); bubble("u", m.message); history.push("Guest: " + m.message); wait(true); } return; }
      if (mode === "voice" && !speaking) setTimeout(() => { if (live() && !speaking) replyWindow(); }, 1500);
      wait(false); bubble("a", m.message.trim()); history.push("Receptionist: " + m.message.trim());
    },
    onModeChange: m => {
      if (!live() || mode !== "voice") return;
      const was = speaking; speaking = m.mode === "speaking";
      if (speaking) { clearTimers(); callState("speaking"); }
      else if (was) { awaiting = false; replyWindow(); }
    },
    onError: e => console.error("KODEDESK", e),
    onDisconnect: () => { if (!live()) return; const was = mode; run++; stopVoice(); session = opening = mode = null; wait(false); $("call").hidden = true; if (was === "voice") bubble("s", t.ended); }
  };
  if (kind === "text") { options.textOnly = true; options.overrides.conversation = { textOnly: true }; }
  opening = window.ElevenLabs.Conversation.startSession(options).then(s => {
    if (!live()) { s.endSession(); throw new Error("replaced"); }
    session = s; opening = null;
    let context = `The guest chose ${{ es: "Spanish", en: "English", fr: "French" }[lang]} on the page. The reception language for notices is ${{ es: "Spanish", en: "English", fr: "French" }[desk]}.`;
    if (history.length) context += "\nThe conversation so far:\n" + history.slice(-14).join("\n");
    s.sendContextualUpdate(context);
    return s;
  }).catch(e => { if (live()) { opening = session = mode = null; } throw e; });
  return opening;
}
function close() { run++; stopVoice(); const s = session; session = opening = mode = null; wait(false); $("call").hidden = true; if (s) Promise.resolve(s.endSession()).catch(() => {}); }

/* A voice conversation is a short call. The microphone closes by itself:
   8 s without a first word, 5 s of silence after the receptionist speaks, or 10 s without an answer.
   To talk again, the guest taps the microphone. Same times as the first KODEDESK demo. */
const FIRST_WORDS = 8000, SILENCE = 5000, NO_ANSWER = 10000, SPEECH_LEVEL = 0.08;
let speaking = false, awaiting = false, idle = null, poll = null;
function clearTimers() { clearTimeout(idle); clearInterval(poll); idle = poll = null; }
function stopVoice() { clearTimers(); speaking = awaiting = false; }
function hangUp() { if (!session || mode !== "voice") return; close(); bubble("s", t.ended); }
function closeIn(ms) { clearTimeout(idle); idle = setTimeout(hangUp, ms); }
function onVoice(fn) {                 // calls fn when the guest is heard for about 0.3 s
  let hits = 0; clearInterval(poll);
  poll = setInterval(() => { const v = session && session.getInputVolume ? session.getInputVolume() : 0; if (v > SPEECH_LEVEL) { if (++hits >= 3) { hits = 0; fn(); } } else hits = 0; }, 100);
}
function heard() { if (!session || mode !== "voice") return; awaiting = true; callState("listening"); closeIn(NO_ANSWER); onVoice(() => closeIn(NO_ANSWER)); }
function replyWindow() {
  if (!session || mode !== "voice" || speaking || (awaiting && idle)) return;
  awaiting = false; callState("window"); closeIn(SILENCE); onVoice(heard);
}

async function write(text) {
  text = text.trim(); if (!text) return;
  show("chat"); bubble("u", text);
  try {
    const ready = open("text"); wait(true);
    const s = await ready;       // typed messages get written answers
    s.sendUserMessage(text); history.push("Guest: " + text);
  } catch (e) { if (e.message === "replaced") return; console.error("KODEDESK", e); wait(false); bubble("s", t.error); }
}
$("bar").onsubmit = e => { e.preventDefault(); const v = $("msg").value; $("msg").value = ""; write(v); };

function callState(s) { $("call").hidden = false; $("callT").textContent = t[s]; $("call").toggleAttribute("data-on", s !== "connecting"); }
$("mic").onclick = async () => {
  if (!$("call").hidden) return;
  show("chat"); callState("connecting");
  try {
    if (!navigator.mediaDevices) throw new DOMException("", "NotAllowedError");
    (await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach(x => x.stop());
    if ($("call").hidden) return;       // cancelled while asking for permission
    const ready = open("voice"); callState("connecting");
    await ready;
    if (!speaking) { callState("listening"); closeIn(FIRST_WORDS); onVoice(heard); }
  } catch (e) {
    if (e.message === "replaced") return;
    console.error("KODEDESK", e); $("call").hidden = true;
    bubble("s", ["NotAllowedError", "NotFoundError", "NotReadableError"].includes(e.name) ? t.mic : t.error);
  }
};
$("hang").onclick = () => { const talking = mode === "voice" && session; close(); if (talking) bubble("s", t.ended); };

/* ---------- reception ---------- */
const TYPES = Object.keys(D.es.types);
function receive(p) {
  const r = { id: nextId++, at: now(), fresh: true, state: "new", type: TYPES.includes(p.request_type) ? p.request_type : "other", urgent: p.priority === "URGENT",
    room: String(p.room || ""), guest: D.es.langs[p.guest_language] ? p.guest_language : "other", summary: String(p.summary || ""), details: String(p.details || ""), why: String(p.urgent_reason || ""), unanswered: String(p.unanswered || "") };
  requests.unshift(r);
  card("", "bell", t.sent, D[lang].types[r.type]);
  draw(); r.fresh = false;
}
function decide(r, state) {
  r.state = state; draw();
  if (r.sample) return;
  card(state === "declined" ? "no" : "ok", state === "declined" ? "bell" : "ok", t[state], D[lang].types[r.type]);
  const line = `Reception has ${state === "declined" ? "declined" : state === "confirmed" ? "confirmed" : "taken charge of"} this request: ${r.summary}`;
  history.push("Note: " + line);
  if (session) session.sendContextualUpdate(line + ". The guest has already been told.");
}
function draw() {
  const d = D[desk], isNew = r => r.state === "new";
  const open = requests.filter(isNew), hot = open.filter(r => r.urgent);
  $("nums").replaceChildren(...[[open.length, d.pending], [hot.length, d.urgent, hot.length ? "hot" : ""], [requests.length - open.length, d.done]].map(([n, label, cls]) => { const x = el("div", cls); x.append(el("dt", "", label), el("dd", "", n)); return x; }));
  $("badge").hidden = !open.length; $("badge").textContent = open.length;
  const rank = r => isNew(r) ? (r.urgent ? 0 : 1) : 2;
  $("list").replaceChildren(...[...requests].sort((a, b) => rank(a) - rank(b) || b.id - a.id).map(r => {
    const s = r.sample != null ? d.samples[r.sample] : null;
    const row = el("article", "req" + (r.urgent && isNew(r) ? " urgent" : "") + (isNew(r) ? "" : " closed") + (r.fresh ? " new" : ""));
    const body = el("div"), meta = el("div", "meta");
    if (r.urgent) meta.append(el("span", "tag", d.isUrgent));
    const room = !r.room || r.room === "unknown" ? `${d.room} ?` : /^\d+$/.test(r.room) ? `${d.room} ${r.room}` : r.room;
    meta.append(el("span", "", room), el("span", "", d.types[r.type]), el("span", "", d.langs[r.guest])); if (s) meta.append(el("span", "", d.example));
    body.append(meta, el("h3", "", s ? s[3] : r.summary || d.types[r.type]), el("p", "", s ? s[4] : r.details));
    if (r.why) body.append(el("p", "why", r.why));
    if (r.unanswered) body.append(el("p", "why", `${d.unanswered}: ${r.unanswered}`));
    row.append(el("time", "", r.at), body);
    if (isNew(r)) {
      const box = el("div", "do"), add = (label, state, cls) => { const b = el("button", cls, label); b.type = "button"; b.onclick = () => decide(r, state); box.append(b); };
      if (r.urgent) add(d.attend, "attended", "yes"); else { add(d.confirm, "confirmed", "yes"); add(d.decline, "declined", ""); }
      row.append(box);
    } else row.append(el("div", "state" + (r.state === "declined" ? " no" : ""), d["s_" + r.state]));
    return row;
  }));
}
function deskLang(code) {
  desk = code; const d = D[code]; $("desk").lang = code; document.documentElement.lang = code;
  $("dTitle").textContent = `${d.title} ${H.name}`; $("tagline").textContent = d.tagline; $("gLine").textContent = "* " + d.guestLine; $("rLine").textContent = "* " + d.line; $("note").textContent = d.note; $("reset").textContent = d.reset;
  document.querySelector("[data-go=guest]").textContent = d.guest; document.querySelector("[data-go=desk] span").textContent = d.desk;
  $("dlang").replaceChildren(...Object.keys(D).map(c => { const b = el("button", "", c.toUpperCase()); b.type = "button"; b.setAttribute("aria-label", T[c].lang); b.setAttribute("aria-pressed", c === code); b.onclick = () => { deskLang(c); if (session) session.sendContextualUpdate(`The reception language for notices is now ${{ es: "Spanish", en: "English", fr: "French" }[c]}.`); }; return b; }));
  draw();
}
function view(v) { document.body.dataset.view = v; document.querySelectorAll("[data-go]").forEach(b => b.setAttribute("aria-pressed", b.dataset.go === v)); }
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => view(b.dataset.go));

function restart() {
  close(); history = []; nextId = 1; $("msgs").replaceChildren(); $("msg").value = "";
  requests = D.es.samples.map((s, i) => ({ id: -i, sample: i, at: ["03:12", "01:47"][i], state: s[6] || "new", type: s[0], room: s[1], guest: s[2], urgent: false }));
  show("lang"); draw();
}
$("reset").onclick = restart;
addEventListener("pagehide", close);
/* The phone and the monitor are one drawing, 1450 x 716, scaled as a whole, so they look the same on every screen.
   52 px above and below and 65 px at the sides stay free around it. The strips above (at least 42 px)
   and below (at least 32 px) take up whatever height is left. */
const fit = () => document.documentElement.style.setProperty("--z", Math.max(.45, Math.min(innerWidth / 1580, (innerHeight - 42 - 32) / 820)).toFixed(4));
addEventListener("resize", fit); fit();
document.body.dataset.monitor = new URLSearchParams(location.search).get("monitor") || "1";
deskLang(desk); view("guest"); restart();
})();
