{ const u = new URL(location.href); if (u.searchParams.get("v") !== "9") { u.searchParams.set("v", "9"); location.replace(u); } }
