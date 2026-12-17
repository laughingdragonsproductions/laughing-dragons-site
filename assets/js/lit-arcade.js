/** The Lit-Arcade featured production page */

function renderLitArcadeGalleryItem(item) {
  if (!item || !item.src) return "";
  const cap = item.caption ? `<figcaption>${item.caption}</figcaption>` : "";
  const planning = item.planning ? " lit-arcade-figure-planning" : "";
  if (item.type === "video") {
    const poster = item.poster ? ` poster="${item.poster}"` : "";
    return `<figure class="lit-arcade-figure lit-arcade-figure-video reveal${planning}">
      <video class="lit-arcade-clip" src="${item.src}"${poster} muted loop playsinline controls preload="metadata"></video>
      ${cap}
    </figure>`;
  }
  const alt = item.alt || "";
  return `<figure class="lit-arcade-figure reveal${planning}">
    <img src="${item.src}" alt="${alt}" loading="lazy" width="960" height="540" />
    ${cap}
  </figure>`;
}

function renderLitArcadeGallery() {
  const items =
    typeof getLitArcadeGalleryItems === "function" ? getLitArcadeGalleryItems() : [];
  if (!items.length) return "";
  return `<div class="lit-arcade-gallery">${items.map((i) => renderLitArcadeGalleryItem(i)).join("")}</div>`;
}

function renderLitArcadeRobloxCta() {
  const url = typeof getRobloxLitArcadeUrl === "function" ? getRobloxLitArcadeUrl() : "";
  if (url) {
    return `<p class="lit-arcade-cta reveal">
      <a class="btn btn-primary" href="${url}" rel="noopener noreferrer">Play on Roblox</a>
      <span class="lit-arcade-cta-note">Opens roblox.com — Roblox account required.</span>
    </p>`;
  }
  return `<p class="lit-arcade-cta reveal">
    <span class="btn btn-primary btn-disabled" aria-disabled="true">Coming soon on Roblox</span>
    <span class="lit-arcade-cta-note">We will link here as soon as the experience is published. Check back on the home page FEATURED slot for weekly build notes.</span>
  </p>`;
}

function renderWeeklyLogCard(entry, { featured = false } = {}) {
  if (!entry) return "";
  const bullets =
    entry.bullets && entry.bullets.length
      ? `<ul class="weekly-log-bullets">${entry.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
      : "";
  const shot =
    entry.image ||
    (typeof getLitArcadeHeroStill === "function" ? getLitArcadeHeroStill() : "");
  const img = shot
    ? `<img src="${shot}" alt="The Lit-Arcade on Roblox" class="weekly-log-shot" loading="lazy" width="960" height="540" />`
    : "";
  const tag = featured ? `<span class="status-tag status-new">This week</span>` : "";
  return `<article class="weekly-log-card reveal${featured ? " weekly-log-card-featured" : ""}">
    <div class="weekly-log-card-head">
      <p class="pillar-eyebrow">${entry.weekLabel} · ${entry.project}</p>
      <h2>${entry.headline}</h2>
      ${tag}
    </div>
    ${img}
    <p>${entry.summary}</p>
    ${bullets}
  </article>`;
}

function renderLitArcadeHub() {
  const latest =
    typeof getLatestWeeklyLogEntry === "function" ? getLatestWeeklyLogEntry() : null;
  const history = (typeof getWeeklyLogEntries === "function" ? getWeeklyLogEntries() : []).slice(1);
  const historyHtml = history.length
    ? `<section class="kids-section reveal" id="weekly-log">
        <div class="kids-section-head">
          <h2>Weekly build log</h2>
          <p>Earlier weeks, newest first. The home page FEATURED slot always shows the latest entry.</p>
        </div>
        <div class="weekly-log-stack">${history.map((e) => renderWeeklyLogCard(e)).join("")}</div>
      </section>`
    : "";

  return `
    <header class="page-header reveal">
      <p class="pillar-eyebrow">Roblox · Next drop</p>
      <h1>The Lit-Arcade</h1>
      <p class="page-lead">Laughing Dragons ticket arcade — coins, cabinets, paper tickets, and a growing island beyond the doors.</p>
    </header>

    ${renderWeeklyLogCard(latest, { featured: true })}

    <section class="prose reveal" id="the-arcade">
      <h2>The arcade</h2>
      <p>The Lit-Arcade is a dark warehouse floor dressed in neon green and purple — a classic ticket-and-prize loop with Laughing Dragons dragons and wyrms on the cabinets instead of generic arcade brands.</p>
      <p>Players earn <strong>tokens</strong> to start cabinet runs. Machines spit <strong>paper tickets</strong> only the earning player can pick up. Tickets spend at the <strong>Prize Hub</strong> for wearables, tools, weekly rotations, and capsule pulls with posted odds.</p>
      <h3>Cabinets in the build</h3>
      <ul>
        <li><strong>Skee-daddle</strong> — skee-ball lanes on the ground floor</li>
        <li><strong>Laughing Dragons Claw</strong> — multiple claw machines and plush targets</li>
        <li><strong>Wack-A-Wyrm</strong> — whack-a-mole with wyrm targets</li>
        <li><strong>Dragula</strong> — west-wall shooter cabinets</li>
        <li><strong>Dragon Run</strong> — lane runner rigs</li>
        <li><strong>Snack-Man</strong> and <strong>Mrs. Snack-Man</strong> — maze collectors</li>
        <li><strong>Dragon Bonk</strong> and <strong>Dragon Slam</strong> — climb and basketball lanes</li>
        <li><strong>Dragon Drag</strong> — upstairs highway dodge on the Lit Printz sim rig</li>
      </ul>
      <p>Hidden token pickups, arcade music, restrooms, a newspaper stand, season pass gifts, and a city minimap are part of the same floor pass.</p>
    </section>

    <section class="prose reveal" id="production">
      <h2>How we are building it</h2>
      <p>Production starts inside the warehouse: shell and anchors, ticket math, prize catalog, then cabinet play rules on named anchors so art can land without breaking prompts or dispensers.</p>
      <p>Scripts live on disk and sync into the canonical place file in Roblox Studio. Layout tools keep the arcade footprint stable while exterior builders grow around it.</p>
      <p>Launch focus is the arcade loop first. Town storefronts and island jobs unlock in later passes after the ticket floor feels complete in playtests.</p>
    </section>

    <section class="prose reveal" id="the-world">
      <h2>The world outside</h2>
      <p>The arcade sits on a reserved superblock inside a surrounding town layout — eighteen through-streets, parking by the east vestibule, and dozens of building pads mapped on the city grid.</p>
      <p><strong>Water</strong> is already part of the island: terrain ocean with tuned color, transparency, wave size, and reflectance; sand shelves for shallow approach; south and west <strong>piers</strong>; client-side <strong>traveling surf</strong> packets along the shorelines; and a non-walkable <strong>distant ocean</strong> with horizon silhouettes.</p>
      <p>Country blockouts, rivers, and pond glass sit farther out. Town merchants and street jobs are built in code but stay gated until the arcade launch funnel is ready.</p>
    </section>

    <section class="kids-section reveal" id="gallery">
      <div class="kids-section-head">
        <h2>Gallery</h2>
        <p>In-game stills from Roblox Studio and play mode — plus the planning map. Short gameplay clips from screen recordings will show up here as we publish them.</p>
      </div>
      ${renderLitArcadeGallery()}
    </section>

    ${historyHtml}

    ${renderLitArcadeRobloxCta()}

    <p class="reveal lit-arcade-back"><a href="/games/#roblox-games">&larr; Roblox on Games hub</a> · <a href="/">Home</a></p>
  `;
}