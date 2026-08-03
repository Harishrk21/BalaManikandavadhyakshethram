/**
 * Postbuild: always inject crawlable meta for key routes.
 * Optional full Puppeteer prerender when PRERENDER=full (local only).
 */
import { spawnSync } from "child_process";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const inject = spawnSync("node", [join(__dirname, "inject-route-meta.mjs")], {
  cwd: root,
  stdio: "inherit",
  env: process.env,
});

if (inject.status !== 0) {
  process.exit(inject.status || 1);
}

if (process.env.PRERENDER === "full") {
  console.log("Running full Puppeteer prerender (PRERENDER=full)…");
  const full = spawnSync("node", [join(__dirname, "prerender-full.mjs")], {
    cwd: root,
    stdio: "inherit",
    env: process.env,
  });
  process.exit(full.status || 0);
}

console.log("Postbuild complete (static SEO meta injection). Set PRERENDER=full for body snapshots.");
