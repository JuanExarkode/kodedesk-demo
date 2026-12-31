{ const u = new URL(location.href); if (u.searchParams.get("v") !== "20") { u.searchParams.set("v", "20"); location.replace(u); } }
