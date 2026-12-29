{ const u = new URL(location.href); if (u.searchParams.get("v") !== "12") { u.searchParams.set("v", "12"); location.replace(u); } }
