/**
 * Inject crawlable <head> meta into static HTML for key + locality routes.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { KEY_SEO_ROUTES, SITE_URL, SITE_NAME } from "./seo-routes.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const buildDir = join(__dirname, "..", "build");
const indexPath = join(buildDir, "index.html");

const AREA_NAMES = {
  "anna-nagar": "Anna Nagar",
  velachery: "Velachery",
  porur: "Porur",
  tambaram: "Tambaram",
  omr: "OMR",
  ecr: "ECR",
  adyar: "Adyar",
  tnagar: "T Nagar",
  chromepet: "Chromepet",
  avadi: "Avadi",
  ambattur: "Ambattur",
  medavakkam: "Medavakkam",
  pallikaranai: "Pallikaranai",
  perungudi: "Perungudi",
  sholinganallur: "Sholinganallur",
};

const CITY_META = {
  coimbatore: "Tamil Nadu",
  madurai: "Tamil Nadu",
  trichy: "Tamil Nadu",
  salem: "Tamil Nadu",
  erode: "Tamil Nadu",
  tirunelveli: "Tamil Nadu",
  vellore: "Tamil Nadu",
  thanjavur: "Tamil Nadu",
  kanchipuram: "Tamil Nadu",
  hosur: "Tamil Nadu",
  nagercoil: "Tamil Nadu",
  visakhapatnam: "Andhra Pradesh",
  vijayawada: "Andhra Pradesh",
  guntur: "Andhra Pradesh",
  nellore: "Andhra Pradesh",
  tirupati: "Andhra Pradesh",
  kakinada: "Andhra Pradesh",
  rajahmundry: "Andhra Pradesh",
  kurnool: "Andhra Pradesh",
  anantapur: "Andhra Pradesh",
  kadapa: "Andhra Pradesh",
  hyderabad: "Telangana",
  warangal: "Telangana",
  nizamabad: "Telangana",
  karimnagar: "Telangana",
  khammam: "Telangana",
  ramagundam: "Telangana",
  mahbubnagar: "Telangana",
  nalgonda: "Telangana",
  adilabad: "Telangana",
  siddipet: "Telangana",
};

const localityRoutes = [
  ...Object.entries(AREA_NAMES).map(([slug, name]) => ({
    path: `/chenda-melam-${slug}`,
    title: `Chenda Melam in ${name} | Wedding Melam Chennai`,
    description: `Book Chenda Melam in ${name}, Chennai for weddings — groom entry, baraat, reception. Professional Kerala Melam team. WhatsApp +91 6379 135 988.`,
    image: `${SITE_URL}/gallery-shrine-performers-group.jpeg`,
  })),
  ...Object.entries(CITY_META).map(([slug, state]) => {
    const name = slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    const pretty = {
      tnagar: "T Nagar",
      "visakhapatnam": "Visakhapatnam",
      vijayawada: "Vijayawada",
      tirupati: "Tirupati",
      rajahmundry: "Rajahmundry",
      mahbubnagar: "Mahbubnagar",
    }[slug] || name;
    return {
      path: `/chenda-melam-${slug}`,
      title: `Chenda Melam in ${pretty} | Wedding Melam ${state}`,
      description: `Book Chenda Melam in ${pretty}, ${state} for weddings — groom entry, baraat, reception. Professional Kerala Melam team. WhatsApp +91 6379 135 988.`,
      image: `${SITE_URL}/gallery-shrine-performers-group.jpeg`,
    };
  }),
];

if (!existsSync(indexPath)) {
  console.error("build/index.html not found — run react-scripts build first");
  process.exit(1);
}

const baseHtml = readFileSync(indexPath, "utf8");

const escapeAttr = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");

const upsertMeta = (html, attr, key, content) => {
  const re = new RegExp(`<meta[^>]*${attr}=["']${key}["'][^>]*>`, "i");
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`;
  if (re.test(html)) return html.replace(re, tag);
  return html.replace("</head>", `  ${tag}\n</head>`);
};

const upsertCanonical = (html, href) => {
  const re = /<link[^>]*rel=["']canonical["'][^>]*>/i;
  const tag = `<link rel="canonical" href="${escapeAttr(href)}" />`;
  if (re.test(html)) return html.replace(re, tag);
  return html.replace("</head>", `  ${tag}\n</head>`);
};

const upsertTitle = (html, title) => {
  if (/<title>[\s\S]*?<\/title>/i.test(html)) {
    return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(title)}</title>`);
  }
  return html.replace("</head>", `  <title>${escapeAttr(title)}</title>\n</head>`);
};

const injectJsonLd = (html, data) => {
  const script = `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
  return html.replace("</head>", `  ${script}\n</head>`);
};

const injectNoscript = (html, route) => {
  const block = `<noscript><p>${escapeAttr(route.title)}. ${escapeAttr(route.description)} <a href="${SITE_URL}/contact">Contact us</a> or WhatsApp +91 6379 135 988.</p></noscript>`;
  if (html.includes("<noscript>")) {
    return html.replace(/<noscript>[\s\S]*?<\/noscript>/i, block);
  }
  return html.replace('<div id="root"></div>', `${block}\n    <div id="root"></div>`);
};

const allRoutes = [...KEY_SEO_ROUTES, ...localityRoutes];
let count = 0;

for (const route of allRoutes) {
  const canonical = `${SITE_URL}${route.path === "/" ? "" : route.path}`;
  let html = baseHtml;
  html = upsertTitle(html, route.title);
  html = upsertMeta(html, "name", "description", route.description);
  html = upsertMeta(html, "name", "robots", "index, follow");
  html = upsertCanonical(html, canonical);
  html = upsertMeta(html, "property", "og:title", route.title);
  html = upsertMeta(html, "property", "og:description", route.description);
  html = upsertMeta(html, "property", "og:url", canonical);
  html = upsertMeta(html, "property", "og:type", "website");
  html = upsertMeta(html, "property", "og:site_name", SITE_NAME);
  html = upsertMeta(html, "property", "og:image", route.image);
  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:title", route.title);
  html = upsertMeta(html, "name", "twitter:description", route.description);
  html = upsertMeta(html, "name", "twitter:image", route.image);
  html = injectJsonLd(html, {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: route.title,
    description: route.description,
    url: canonical,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  });
  html = injectNoscript(html, route);

  if (route.path === "/") {
    writeFileSync(indexPath, html);
  } else {
    const outDir = join(buildDir, route.path.slice(1));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "index.html"), html);
  }
  count += 1;
}

copyFileSync(indexPath, join(buildDir, "404.html"));
console.log(`Injected crawlable meta for ${count} routes + 404.html`);
