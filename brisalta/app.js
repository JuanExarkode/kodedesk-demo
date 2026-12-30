{ const u = new URL(location.href); if (u.searchParams.get("v") !== "15") { u.searchParams.set("v", "15"); location.replace(u); } }
