/**
 * Sprint 08 Celestial Terrain click-through.
 * node scripts/verify-sprint08.mjs
 */
import { chromium, webkit, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/sprint-08/screenshots");
fs.mkdirSync(OUT, { recursive: true });
const results = [];
const failures = [];

function record(row) {
  results.push(row);
  console.log(`${row.ok ? "PASS" : "FAIL"}  ${row.engine}/${row.viewport}  ${row.step}${row.detail ? ` — ${row.detail}` : ""}`);
  if (!row.ok) failures.push(row);
}

async function settle(page, ms = 400) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

async function run(engine, browserType, contextOptions, prefix) {
  const browser = await browserType.launch({ headless: true });
  const page = await browser.newPage(contextOptions);
  const vp = contextOptions.viewport?.width ?? "?";
  const step = async (name, fn) => {
    try {
      await fn();
      record({ ok: true, engine, viewport: vp, step: name });
    } catch (err) {
      record({ ok: false, engine, viewport: vp, step: name, detail: String(err.message || err).slice(0, 400) });
    }
  };

  await step("entrance and observatory folio", async () => {
    await page.goto(`${BASE}/observatory`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    await page.getByRole("link", { name: /The Celestial Terrain/i }).click();
    await settle(page);
    assert.match(page.url(), /\/observatory\/celestial-terrain/);
    const text = await page.locator("body").innerText();
    assert.match(text, /How do we inhabit the cycles of the world around us/);
    assert.match(text, /Observe the sky\. Follow its rhythms\./);
    assert.match(text, /Observation location/i);
    assert.match(text, /not your position/);
    assert.equal(await page.locator(".celestial-entrance__plate img").count(), 1);
    assert.doesNotMatch(text, /Observed Life|Visual Maps/);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 1, `overflow ${overflow}`);
    await page.screenshot({ path: path.join(OUT, `${prefix}-entrance.png`) });
  });

  await step("date, hemisphere, and plate", async () => {
    await page.locator("input[type=date]").fill("2024-06-21");
    await settle(page, 200);
    let text = await page.locator("body").innerText();
    assert.match(text, /Northern astronomical season: Summer/);
    assert.match(text, /Southern astronomical season: Winter/);
    const greenwich = text.match(/Daylight at Royal Observatory, Greenwich: ([0-9]+)h/);
    await page.getByRole("button", { name: "Sydney Observatory" }).click();
    await settle(page, 200);
    text = await page.locator("body").innerText();
    assert.match(text, /Sydney Observatory/);
    assert.match(text, /33\.8599° S/);
    assert.doesNotMatch(text, /-\d+\.\d+° S/);
    assert.match(text, /Northern astronomical season: Summer/);
    const sydney = text.match(/Daylight at Sydney Observatory: ([0-9]+)h/);
    assert.ok(greenwich && sydney && Number(greenwich[1]) > Number(sydney[1]), `${greenwich} vs ${sydney}`);
    await page.getByRole("button", { name: /Moon, ecliptic longitude/i }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /schematic of that illumination/i);
    await page.getByRole("tab", { name: "The Living World" }).click();
    assert.match(await page.locator("body").innerText(), /Photoperiod in plants/);
    assert.match(await page.locator("body").innerText(), /Moon/);
    const venus = page.locator(".celestial-list").getByRole("button", { name: /^Venus / });
    await venus.focus();
    await page.keyboard.press("Enter");
    assert.match(await page.locator(".celestial-object h3").innerText(), /^Venus$/);
    await page.getByRole("button", { name: "Next day" }).click();
    assert.equal(await page.locator("input[type=date]").inputValue(), "2024-06-22");
    await page.getByRole("button", { name: "Previous day" }).click();
    assert.equal(await page.locator("input[type=date]").inputValue(), "2024-06-21");
    await page.getByRole("button", { name: "Today" }).click();
    const today = await page.locator("input[type=date]").inputValue();
    assert.match(today, /^\d{4}-\d{2}-\d{2}$/);
    await page.locator(".celestial-study").scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(OUT, `${prefix}-study.png`) });
  });

  await step("evidence and sources", async () => {
    await page.locator("input[type=date]").fill("2024-06-21");
    await page.getByRole("tab", { name: "The Interpreted Sky" }).click();
    const panel = page.locator("#celestial-layer");
    const details = panel.locator("details").filter({ hasText: "Genesis 1:1–5" });
    const summary = details.locator("summary");
    await summary.focus();
    assert.equal(await page.evaluate(() => document.activeElement && document.activeElement.tagName), "SUMMARY");
    await page.keyboard.press("Enter");
    assert.notEqual(await details.getAttribute("open"), null);
    const text = await page.locator("body").innerText();
    assert.match(text, /historical material/i);
    const genesis = details.getByRole("link", { name: /Genesis 1:1–5/i });
    await genesis.click();
    await settle(page);
    assert.match(page.url(), /\/observatory\/the-text\/genesis-1-1-5/);
  });

  await step("protected routes", async () => {
    for (const route of ["/", "/atlas", "/evolutionary-spiral", "/inquiry", "/essays", "/observatory/the-text"]) {
      const response = await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      assert.equal(response.status(), 200, route);
    }
    const maps = await page.goto(`${BASE}/visual-maps`, { waitUntil: "domcontentloaded", timeout: 60000 });
    assert.equal(maps.status(), 200);
    assert.match(page.url(), /\/inquiry/);
    const growing = await page.request.get(`${BASE}/observatory/growing`);
    assert.equal(growing.status(), 404);
  });

  await browser.close();
}

const iphone = devices["iPhone 13"];
await run("chromium", chromium, { viewport: { width: 1280, height: 800 } }, "s08-desktop");
await run("webkit", webkit, { ...iphone, viewport: { width: 390, height: 664 } }, "s08-mobile");
const passed = results.filter((row) => row.ok).length;
console.log(`\n${passed}/${results.length} passed`);
if (failures.length) process.exit(1);
