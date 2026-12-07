/**
 * Capture Creative Reference Library screenshots (desktop + mobile).
 * Read-only against local preview — does not change app source.
 */
import { chromium, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.LT_PREVIEW_URL || "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/visual/accepted/screenshots");
fs.mkdirSync(OUT, { recursive: true });

const DESKTOP = { width: 1280, height: 800 };
const MOBILE = devices["iPhone 13"];

async function settle(page, ms = 900) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

async function shot(page, name) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log("wrote", path.relative(process.cwd(), file));
}

async function captureViewport(browser, label, contextOptions, pages) {
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();

  for (const step of pages) {
    await page.goto(step.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, step.waitMs ?? 1200);
    if (step.prepare) await step.prepare(page);
    await shot(page, `${step.name}-${label}`);
  }

  await context.close();
}

async function openTerritoryInspect(page) {
  // Prefer accessible name for Root Territory button/marker.
  const candidates = [
    page.getByRole("button", { name: /Living systems/i }),
    page.getByRole("button", { name: /Reality/i }),
    page.locator("[data-territory], .atlas-territory, button").filter({ hasText: /Living systems/i }),
  ];
  for (const loc of candidates) {
    const first = loc.first();
    if (await first.count().catch(() => 0)) {
      try {
        await first.click({ timeout: 2500 });
        await settle(page, 1400);
        return;
      } catch {
        /* try next */
      }
    }
  }
  // Fallback: click brass locus near left labels via text content
  const text = page.getByText("Living systems", { exact: false }).first();
  if (await text.count()) {
    await text.click({ timeout: 2500 }).catch(() => {});
    await settle(page, 1400);
  }
}

const routes = [
  { name: "homepage", url: `${BASE}/` },
  { name: "observatory", url: `${BASE}/observatory` },
  { name: "atlas-entrance", url: `${BASE}/atlas` },
  {
    name: "atlas-territory-interior",
    url: `${BASE}/atlas`,
    waitMs: 1500,
    prepare: openTerritoryInspect,
  },
  {
    name: "chamber-structure-beneath-reality",
    url: `${BASE}/chambers/the-structure-beneath-reality`,
  },
];

const browser = await chromium.launch({ headless: true });
try {
  await captureViewport(browser, "desktop", { viewport: DESKTOP }, routes);
  await captureViewport(
    browser,
    "mobile",
    {
      ...MOBILE,
      viewport: MOBILE.viewport,
    },
    routes,
  );
} finally {
  await browser.close();
}

console.log("done", OUT);
