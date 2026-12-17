/** Public studio weekly log — newest entry first. Drives homepage FEATURED and Lit-Arcade page lead. */
window.WEEKLY_LOG = {
  entries: [
    {
      id: "2025-12-16",
      weekLabel: "Week of Dec 16, 2025",
      project: "The Lit-Arcade",
      headline: "The Lit-Arcade — our next studio drop",
      summary:
        "A two-story ticket arcade on Roblox is taking shape, with cabinets, paper tickets, and a Prize Hub — and the island around it is growing street by street, coast to coast.",
      bullets: [
        "Two-story arcade shell with token cabinets, floor tickets, and a Prize Hub counter",
        "Cabinet lineup in build: Skee-daddle, Laughing Dragons Claw, Wack-A-Wyrm, Dragula, Dragon Run, Snack-Man, Dragon Bonk, Dragon Slam, and Dragon Drag on the upstairs rig",
        "Season pass HUD with gift ladder and quest track wired for launch",
        "Surrounding town blockout: street grid, parking by the east door, and labeled city map planning",
        "Coast terrain with swimmable ocean, tuned wave color, and traveling surf visuals along the shore",
        "Distant ocean horizon and pier props sketched for the open island",
      ],
      image: "/assets/games/lit-arcade/screenshots/arcade-floor.jpg",
      href: "/games/lit-arcade/",
    },
  ],
};

/** Newest week (array index 0). */
function getLatestWeeklyLogEntry() {
  const list = window.WEEKLY_LOG?.entries;
  return list && list.length ? list[0] : null;
}

function getWeeklyLogEntries() {
  return window.WEEKLY_LOG?.entries || [];
}