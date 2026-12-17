/** Laughing Dragons Productions - site config */
window.SITE_CONFIG = {
  name: "Laughing Dragons",
  legalName: "Laughing Dragons Productions",
  tagline: "Inside the workroom - games, news, tools, prints, and maker gear.",
  domain: "https://laughing-dragons.com",
  web3formsAccessKey: "0235bcac-35ff-4f1c-b17b-e08aaf3866e1",
  links: {
    litPrintz: "https://litprintz.com",
    litPrintzCatalog: "https://litprintz.com/collections/all",
    /** Cloudflare Pages catalog mirror URL - set when deployed; Buy still goes to litprintz.com */
    litPrintzMirror: "",
    litPrintzCollections: {
      coozies: "https://litprintz.com/collections/coozies",
      candleHolders: "https://litprintz.com/collections/candle-holders",
      rollingTrays: "https://litprintz.com/collections/rolling-trays",
      notebooks: "https://litprintz.com/collections/notebooks",
      horror: "https://litprintz.com/collections/horror",
      popCulture: "https://litprintz.com/collections/pop-culture",
      bundleDeals: "https://litprintz.com/collections/bundle-deals",
      thisWeeksDrop: "https://litprintz.com/collections/og-lv-cooler-drop",
    },
    litPrintzFeaturedProduct: "https://litprintz.com/products/them-1947-alien-coozie-free-stl",
    shop: "https://litprintz.com",
    etsy: "https://litprintz.com",
    shopify: "https://litprintz.com",
    youtube: "https://www.youtube.com/@laughingdragons3800",
    tiktok: "https://www.tiktok.com/@laughingdragonsprints",
    associatedGuess: "https://theassociatedguess.com",
    associatedGuessNewsroom: "https://theassociatedguess.com/newsroom.html",
    associatedGuessRss: "https://theassociatedguess.com/feed.xml",
    privacyLegacy: "https://sparkster1010.github.io/LDPPP/privacy.html",
    tools: "https://laughing-dragons.com/tools/",
  },
  roblox: {
    litArcade: {
      /** Set when the experience is published on Roblox (Creator Dashboard → place ID). */
      placeId: "",
      urlSlug: "Laughing-Dragons-The-Lit-Arcade",
    },
  },
  adsense: {
    publisherId: "ca-pub-7048606415692002",
    slots: {
      header: "2936560577",
      footer: "4852277474",
      inContent: "7102817128",
    },
  },
};

/** Public Roblox URL for The Lit-Arcade — empty until placeId is set. */
function getRobloxLitArcadeUrl() {
  const lit = window.SITE_CONFIG?.roblox?.litArcade || {};
  const placeId = String(lit.placeId || "").trim();
  if (!placeId) return "";
  const slug = String(lit.urlSlug || "Laughing-Dragons-The-Lit-Arcade").trim();
  return `https://www.roblox.com/games/${placeId}/${slug}`;
}