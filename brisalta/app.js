{ const u = new URL(location.href); if (u.searchParams.get("v") !== "16") { u.searchParams.set("v", "16"); location.replace(u); } }
