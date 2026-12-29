{ const u = new URL(location.href); if (u.searchParams.get("v") !== "8") { u.searchParams.set("v", "8"); location.replace(u); } }
