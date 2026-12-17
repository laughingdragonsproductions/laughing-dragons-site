/** Lit-Arcade gallery stills and short gameplay clips (newest / hero first). */
window.LIT_ARCADE_MEDIA = {
  /** Default card / weekly log image when entry has no `image`. */
  heroStill: "/assets/games/lit-arcade/screenshots/arcade-floor.jpg",
  gallery: [
    {
      type: "image",
      src: "/assets/games/lit-arcade/screenshots/arcade-floor.jpg",
      alt: "Two-story Laughing Dragons ticket arcade interior with neon green and purple, cabinets, claw machines, and mezzanine",
      caption:
        "In-game — two-story ticket floor with Laughing Dragons cabinets, Prize Hub glow, and Lit Printz upstairs signage.",
    },
    {
      type: "image",
      src: "/assets/games/lit-arcade/screenshots/island-coast-quickstop.jpg",
      alt: "Roblox play view of Quickstop gas station, town streets, and blue ocean beyond the coast",
      caption:
        "In-game — Quickstop and starter town lots on the island; terrain ocean and blockouts behind the grid.",
    },
    {
      type: "image",
      src: "/assets/games/lit-arcade/screenshots/town-quickstop-studio.jpg",
      alt: "Roblox Studio view of the Quickstop building on grass lots facing the coast",
      caption: "Studio — same Quickstop pad on the surrounding-town layout (south coast in the distance).",
    },
    {
      type: "image",
      src: "/assets/games/lit-arcade/city-map.png",
      alt: "Top-down city map with arcade hub, parking, and Lit Printz block labeled",
      caption: "Planning map — arcade superblock, parking, and street grid (reference layout).",
      planning: true,
    },
  ],
  /** Drop `.mp4` or `.webm` files in `assets/games/lit-arcade/clips/` and add rows here. */
  clips: [],
};

function getLitArcadeHeroStill() {
  return window.LIT_ARCADE_MEDIA && window.LIT_ARCADE_MEDIA.heroStill
    ? window.LIT_ARCADE_MEDIA.heroStill
    : "/assets/games/lit-arcade/screenshots/arcade-floor.jpg";
}

function getLitArcadeGalleryItems() {
  const media = window.LIT_ARCADE_MEDIA || {};
  const gallery = Array.isArray(media.gallery) ? media.gallery : [];
  const clips = Array.isArray(media.clips) ? media.clips : [];
  return gallery.concat(clips);
}