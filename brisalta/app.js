{ const u = new URL(location.href); if (u.searchParams.get("v") !== "7") { u.searchParams.set("v", "7"); location.replace(u); } }
