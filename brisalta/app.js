{ const u = new URL(location.href); if (u.searchParams.get("v") !== "13") { u.searchParams.set("v", "13"); location.replace(u); } }
