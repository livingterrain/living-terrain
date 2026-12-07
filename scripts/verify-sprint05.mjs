/**
 * Sprint 05 click-through QA.
 * PLAYWRIGHT_CHROMIUM_USE_HEADLESS_SHELL=0 node scripts/verify-sprint05.mjs
 */
import { chromium, webkit, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/sprint-05/screenshots");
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

async function run(engine, browserType, ctx, prefix) {
  const browser = await launchBrowser(browserType);
  const context = await browser.newContext(ctx);
  const page = await context.newPage();
  const vp = `${ctx.viewport?.width ?? "m"}x${ctx.viewport?.height ?? "m"}`;
  const step = async (name, fn) => {
    try {
      const detail = await fn();
      record({ ok: true, engine, viewport: vp, step: name, detail: typeof detail === "string" ? detail : undefined });
    } catch (err) {
      record({ ok: false, engine, viewport: vp, step: name, detail: String(err?.message || err).slice(0, 280) });
    }
  };

  await step("home sanctuary + about whisper", async () => {
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary").count());
    assert.ok(
      await page.getByRole("link", { name: /An evolving body of work by Chelsea M\. Thacker/i }).count(),
    );
    await shot(page, `${prefix}-01-home`);
  });

  await step("atlas models & instruments + search", async () => {
    await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    assert.equal(await page.locator(".the-void").count(), 0);
    assert.ok(
      (await page.locator('a[href="/evolutionary-spiral"]').count()) > 0 ||
        (await page.getByRole("link", { name: /Models.*Instruments/i }).count()) > 0,
      "Models & Instruments missing",
    );
    assert.ok(await page.getByRole("link", { name: /Follow on Substack/i }).count());
    const searchBtn = page.locator(".sanctuary-nav__search, button:has-text('Search')").first();
    assert.ok(await searchBtn.count(), "search control missing");
    await searchBtn.click();
    await settle(page, 600);
    assert.ok((await page.getByRole("dialog").count()) + (await page.locator("[role='dialog']").count()) > 0);
    await page.keyboard.press("Escape");
    await shot(page, `${prefix}-02-atlas`);
  });

  await step("question deep link inhabit-time", async () => {
    await page.goto(`${BASE}/atlas?question=inhabit-time`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 1800);
    const text = await page.locator("body").innerText();
    assert.ok(
      (await page.locator(".sanctuary-journey").count()) > 0 || /inhabit time/i.test(text),
      "journey not opened",
    );
    await shot(page, `${prefix}-03-question`);
  });

  await step("evolutionary spiral sanctuary chrome", async () => {
    const res = await page.goto(`${BASE}/evolutionary-spiral`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    assert.ok(res && res.status() < 500, `spiral status ${res?.status()}`);
    await settle(page, 1400);
    assert.ok((await page.locator("body").innerText()).trim().length > 40);
    await shot(page, `${prefix}-04-spiral`);
  });

  await step("the-text + search page", async () => {
    await page.goto(`${BASE}/observatory/the-text`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page);
    await shot(page, `${prefix}-05-the-text`);
    await page.goto(`${BASE}/search`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(
      (await page.locator(".lt-sanctuary, .sanctuary-reading, .sanctuary-room, .sanctuary-nav").count()) > 0,
    );
    await shot(page, `${prefix}-06-search`);
  });

  await step("essays still connected", async () => {
    await page.goto(`${BASE}/essays`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    assert.ok(/In Case You Need Me One Day/i.test(await page.locator("body").innerText()));
  });

  await context.close();
  await browser.close();
}

console.log(`Sprint 05 QA @ ${BASE}`);
await run("chromium", chromium, { viewport: { width: 1280, height: 800 } }, "chromium-desktop");
await run("chromium", chromium, { ...devices["iPhone 13"] }, "chromium-mobile");
await run("webkit", webkit, { viewport: { width: 1280, height: 800 } }, "webkit-desktop");
await run("webkit", webkit, { ...devices["iPhone 13"] }, "webkit-mobile");

const out = path.resolve("docs/references/sprint-05/qa-clickthrough-results.md");
fs.writeFileSync(
  out,
  [
    "# Sprint 05 — Click-through QA",
    "",
    `Verified ${new Date().toISOString().slice(0, 10)} @ \`${BASE}\`.`,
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
console.log("Wrote", path.relative(process.cwd(), out));
if (failures.length) process.exit(1);
console.log("All Sprint 05 click-through steps passed.");
