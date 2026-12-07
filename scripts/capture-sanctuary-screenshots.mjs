import { chromium, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.LT_PREVIEW_URL || "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/visual/accepted/living-sanctuary/screenshots");
fs.mkdirSync(OUT, { recursive: true });

async function settle(page, ms = 1100) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

async function shot(page, name) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log("wrote", path.relative(process.cwd(), file));
}

async function run(label, contextOptions) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();

  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settle(page);
  await shot(page, `home-${label}`);

  await page.goto(`${BASE}/observatory`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settle(page);
  await shot(page, `observatory-${label}`);

  await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settle(page, 1400);
  await shot(page, `atlas-entrance-${label}`);

  const living = page.locator('button.sanctuary-territory[data-id="r1-living-systems"]').first();
  if (await living.count()) {
    await living.click();
    await settle(page, 1200);
    await shot(page, `living-systems-${label}`);
  } else {
    // mobile list buttons
    const alt = page.getByRole("button", { name: /Living systems/i }).first();
    if (await alt.count()) {
      await alt.click();
      await settle(page, 1200);
      await shot(page, `living-systems-${label}`);
    }
  }

  await context.close();
  await browser.close();
}

await run("desktop", { viewport: { width: 1280, height: 800 } });
await run("mobile", { ...devices["iPhone 13"] });
console.log("done", OUT);
