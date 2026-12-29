{ const u = new URL(location.href); if (u.searchParams.get("v") !== "14") { u.searchParams.set("v", "14"); location.replace(u); } }
