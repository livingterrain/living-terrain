/**
 * Sprint 04.1 click-through QA.
 * PLAYWRIGHT_CHROMIUM_USE_HEADLESS_SHELL=0 node scripts/verify-sprint041.mjs [baseUrl]
 */
import { chromium, webkit, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/sprint-04.1/screenshots");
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

async function run(engineName, browserType, contextOptions, prefix) {
  const browser = await launchBrowser(browserType);
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  const vp = `${contextOptions.viewport?.width ?? "m"}x${contextOptions.viewport?.height ?? "m"}`;

  const step = async (name, fn) => {
    try {
      const detail = await fn();
      record({ ok: true, engine: engineName, viewport: vp, step: name, detail: typeof detail === "string" ? detail : undefined });
    } catch (err) {
      record({ ok: false, engine: engineName, viewport: vp, step: name, detail: String(err?.message || err).slice(0, 280) });
    }
  };

  await step("home", async () => {
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary").count());
    await shot(page, `${prefix}-01-home`);
  });

  await step("shelves without visual maps", async () => {
    await page.goto(`${BASE}/inquiry`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    const text = await page.locator("body").innerText();
    assert.ok(!/Visual Maps/i.test(text), "Visual Maps still visible on Shelves");
    assert.ok(await page.locator(".lt-sanctuary, .sanctuary-reading, .sanctuary-room").count());
    await shot(page, `${prefix}-02-inquiry`);
  });

  await step("visual-maps redirects to inquiry", async () => {
    await page.goto(`${BASE}/visual-maps`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    assert.match(page.url(), /\/inquiry/);
  });

  await step("books sanctuary", async () => {
    await page.goto(`${BASE}/books`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary, .sanctuary-reading, .sanctuary-room").count());
    await shot(page, `${prefix}-03-books`);
  });

  await step("essay archive includes December sync", async () => {
    await page.goto(`${BASE}/essays`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    const text = await page.locator("body").innerText();
    assert.ok(/In Case You Need Me One Day|The Resistance of Reality|What If We Are Studying the Consequences/i.test(text), "December essays missing from archive");
    await shot(page, `${prefix}-04-essays`);
  });

  await step("atlas + living systems", async () => {
    await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 900);
    await page.locator('button.sanctuary-territory[data-id="r1-living-systems"]').first().click();
    await settle(page, 1000);
    assert.ok(await page.locator(".sanctuary-territory-page").count());
    await shot(page, `${prefix}-05-living-systems`);
  });

  await step("charted maps still public", async () => {
    await page.goto(`${BASE}/atlas/charts`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok((await page.locator("body").innerText()).length > 40);
    await shot(page, `${prefix}-06-charts`);
  });

  await step("evolutionary spiral reachable", async () => {
    await page.goto(`${BASE}/evolutionary-spiral`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    assert.ok((await page.locator("body").innerText()).length > 40);
    await shot(page, `${prefix}-07-spiral`);
  });

  await step("refresh home stays sanctuary", async () => {
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    await page.reload({ waitUntil: "domcontentloaded" });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary").count());
    assert.equal(await page.locator(".the-void").count(), 0);
  });

  await step("console clean enough", async () => {
    const severe = errors.filter((e) => !/favicon|React DevTools|hydration|data-cursor-ref/i.test(e));
    if (severe.length) throw new Error(severe.slice(0, 3).join(" | "));
  });

  await context.close();
  await browser.close();
}

console.log(`Sprint 04.1 QA @ ${BASE}`);
await run("chromium", chromium, { viewport: { width: 1280, height: 800 } }, "chromium-desktop");
await run("chromium", chromium, { ...devices["iPhone 13"] }, "chromium-mobile");
await run("webkit", webkit, { viewport: { width: 1280, height: 800 } }, "webkit-desktop");
await run("webkit", webkit, { ...devices["iPhone 13"] }, "webkit-mobile");

const out = path.resolve("docs/references/sprint-04.1/qa-clickthrough-results.md");
fs.writeFileSync(
  out,
  [
    "# Sprint 04.1 — Click-through QA",
    "",
    `Verified ${new Date().toISOString().slice(0, 10)} @ \`${BASE}\`.`,
    "",
    "| Engine | Viewport | Step | Result | Detail |",
    "|---|---|---|---|---|",
    ...results.map((r) => `| ${r.engine} | ${r.viewport} | ${r.step} | ${r.ok ? "PASS" : "**FAIL**"} | ${(r.detail || "").replace(/\|/g, "/")} |`),
    "",
    `Totals: ${results.filter((r) => r.ok).length} pass / ${failures.length} fail / ${results.length} steps.`,
    "",
  ].join("\n"),
);
console.log("Wrote", path.relative(process.cwd(), out));
if (failures.length) process.exit(1);
console.log("All Sprint 04.1 click-through steps passed.");
