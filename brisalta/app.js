{ const u = new URL(location.href); if (u.searchParams.get("v") !== "18") { u.searchParams.set("v", "18"); location.replace(u); } }
