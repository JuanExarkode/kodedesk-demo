{ const u = new URL(location.href); if (u.searchParams.get("v") !== "19") { u.searchParams.set("v", "19"); location.replace(u); } }
