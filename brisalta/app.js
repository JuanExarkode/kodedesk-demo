{ const u = new URL(location.href); if (u.searchParams.get("v") !== "11") { u.searchParams.set("v", "11"); location.replace(u); } }
