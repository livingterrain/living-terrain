/**
 * Sprint 04 click-through QA — Sanctuary Completion.
 * Run: PLAYWRIGHT_CHROMIUM_USE_HEADLESS_SHELL=0 node scripts/verify-sprint04-sanctuary.mjs [baseUrl]
 */
import { chromium, webkit, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? process.env.LT_PREVIEW_URL ?? "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/sprint-04/screenshots");
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const failures = [];

function record(row) {
  results.push(row);
  console.log(`${row.ok ? "PASS" : "FAIL"}  ${row.engine}/${row.viewport}  ${row.step}${row.detail ? ` — ${row.detail}` : ""}`);
  if (!row.ok) failures.push(row);
}

async function settle(page, ms = 900) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

async function shot(page, name) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: false });
}

async function launchBrowser(browserType) {
  try {
    return await browserType.launch({ headless: true });
  } catch (err) {
    if (!/Executable doesn't exist|headless_shell/i.test(String(err?.message || err))) throw err;
    return browserType.launch({ headless: true, executablePath: browserType.executablePath() });
  }
}

async function clickThrough(engineName, browserType, contextOptions, shotPrefix) {
  const browser = await launchBrowser(browserType);
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const vp = `${contextOptions.viewport?.width ?? "m"}x${contextOptions.viewport?.height ?? "m"}`;

  const step = async (name, fn) => {
    try {
      const detail = await fn();
      record({ ok: true, engine: engineName, viewport: vp, step: name, detail: typeof detail === "string" ? detail : undefined });
    } catch (err) {
      record({ ok: false, engine: engineName, viewport: vp, step: name, detail: String(err?.message || err).slice(0, 280) });
    }
  };

  async function openNav(label) {
    const desktop = page.locator(".sanctuary-nav__links a", { hasText: label });
    if ((await desktop.count()) && (await desktop.first().isVisible())) {
      await desktop.first().click();
      return;
    }
    await page.getByRole("button", { name: /^Menu$/i }).click();
    await page.waitForTimeout(200);
    await page.locator(".sanctuary-nav__drawer a", { hasText: label }).first().click();
  }

  await step("home sanctuary", async () => {
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary").count());
    await shot(page, `${shotPrefix}-01-home`);
  });

  await step("shelves sanctuary", async () => {
    await openNav("The Shelves");
    await settle(page);
    assert.match(page.url(), /\/inquiry/);
    assert.ok(await page.locator(".lt-sanctuary, .sanctuary-room, .sanctuary-reading").count());
    assert.equal(await page.locator(".the-void").count(), 0);
    await shot(page, `${shotPrefix}-02-inquiry`);
  });

  await step("writing sanctuary", async () => {
    await page.goto(`${BASE}/essays`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary, .sanctuary-room, .sanctuary-reading").count());
    await shot(page, `${shotPrefix}-03-essays`);
  });

  await step("charts sanctuary", async () => {
    await page.goto(`${BASE}/atlas/charts`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary, .sanctuary-room, .sanctuary-reading").count());
    await shot(page, `${shotPrefix}-04-charts`);
  });

  await step("observatory growing sanctuary", async () => {
    await page.goto(`${BASE}/observatory/growing`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary, .sanctuary-reading").count());
    await shot(page, `${shotPrefix}-05-growing`);
  });

  await step("threads canonical + sanctuary", async () => {
    await page.goto(`${BASE}/observatory/threads`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    assert.match(page.url(), /\/threads\/?$/);
    assert.ok(await page.locator(".lt-sanctuary, .sanctuary-reading, .sanctuary-room").count());
    await shot(page, `${shotPrefix}-06-threads`);
  });

  await step("atlas + five territories with media", async () => {
    const ids = [
      "r1-living-systems",
      "r2-reality-structure",
      "r3-participation",
      "r4-meaning-orientation",
      "r5-time-emergence",
    ];
    for (const id of ids) {
      await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
      await settle(page, 800);
      await page.locator(`button.sanctuary-territory[data-id="${id}"]`).first().click();
      await settle(page, 1100);
      assert.ok(await page.locator(".sanctuary-territory-page").count(), `missing page ${id}`);
      assert.equal(await page.locator(".the-void").count(), 0, `void on ${id}`);
      assert.ok(
        await page.locator(".sanctuary-territory-body__media img").count(),
        `missing territory media ${id}`,
      );
      await shot(page, `${shotPrefix}-territory-${id}`);
    }
  });

  await step("living journeys sanctuary", async () => {
    await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 900);
    await page.getByRole("button", { name: /Enter living journeys/i }).first().click();
    await settle(page, 1200);
    assert.ok(await page.locator(".sanctuary-journey").count());
    assert.equal(await page.locator(".the-void").count(), 0);
    await shot(page, `${shotPrefix}-07-journey`);
  });

  await step("console clean enough", async () => {
    const severe = errors.filter(
      (e) => !/favicon|Download the React DevTools|hydration|Extra attributes from the server|data-cursor-ref/i.test(e),
    );
    if (severe.length) throw new Error(severe.slice(0, 3).join(" | "));
    return `${severe.length} severe`;
  });

  await context.close();
  await browser.close();
}

const desktop = { viewport: { width: 1280, height: 800 } };
const mobile = { ...devices["iPhone 13"] };

console.log(`Sprint 04 QA @ ${BASE}`);
await clickThrough("chromium", chromium, desktop, "chromium-desktop");
await clickThrough("chromium", chromium, mobile, "chromium-mobile");
await clickThrough("webkit", webkit, desktop, "webkit-desktop");
await clickThrough("webkit", webkit, mobile, "webkit-mobile");

const matrixPath = path.resolve("docs/references/sprint-04/qa-clickthrough-results.md");
fs.writeFileSync(
  matrixPath,
  [
    "# Sprint 04 — Click-through QA results",
    "",
    `Verified ${new Date().toISOString().slice(0, 10)} against \`${BASE}\`.`,
    "",
    "| Engine | Viewport | Step | Result | Detail |",
    "|---|---|---|---|---|",
    ...results.map(
      (r) =>
        `| ${r.engine} | ${r.viewport} | ${r.step} | ${r.ok ? "PASS" : "**FAIL**"} | ${(r.detail || "").replace(/\|/g, "/")} |`,
    ),
    "",
    `Totals: ${results.filter((r) => r.ok).length} pass / ${failures.length} fail / ${results.length} steps.`,
    "",
  ].join("\n"),
);

console.log("\nWrote", path.relative(process.cwd(), matrixPath));
if (failures.length) {
  console.error(`\n${failures.length} failure(s)`);
  process.exit(1);
}
console.log("\nAll Sprint 04 click-through steps passed.");
