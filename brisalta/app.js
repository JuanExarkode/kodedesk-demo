{ const u = new URL(location.href); if (u.searchParams.get("v") !== "10") { u.searchParams.set("v", "10"); location.replace(u); } }
