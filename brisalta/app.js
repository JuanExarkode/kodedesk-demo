{ const u = new URL(location.href); if (u.searchParams.get("v") !== "17") { u.searchParams.set("v", "17"); location.replace(u); } }
