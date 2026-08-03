/**
 * Full Puppeteer body prerender — local use: PRERENDER=full npm run build
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import handler from "serve-handler";
import puppeteer from "puppeteer";
import { KEY_SEO_ROUTES } from "./seo-routes.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const buildDir = join(root, "build");
const PORT = 45678;

if (!existsSync(buildDir)) {
  console.error("Build folder not found.");
  process.exit(1);
}

const routes = KEY_SEO_ROUTES.map((r) => r.path);

const server = createServer((req, res) =>
  handler(req, res, { public: buildDir, rewrites: [{ source: "**", destination: "/index.html" }] })
);

await new Promise((resolve) => server.listen(PORT, resolve));
console.log(`Prerender server on http://localhost:${PORT}`);

const browser = await puppeteer.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});

for (const route of routes) {
  const page = await browser.newPage();
  await page.goto(`http://localhost:${PORT}${route}`, {
    waitUntil: "networkidle0",
    timeout: 60000,
  });
  await page.waitForSelector("#root > *", { timeout: 15000 }).catch(() => {});
  const html = await page.content();
  const outDir = route === "/" ? buildDir : join(buildDir, route.slice(1));
  if (route !== "/") mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
  console.log(`Prerendered body: ${route}`);
  await page.close();
}

await browser.close();
server.close();
console.log(`Full prerender done (${routes.length} routes)`);
