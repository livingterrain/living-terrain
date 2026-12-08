/**
 * Sprint 07.2 Observatory + Text study click-through.
 * node scripts/verify-sprint072.mjs
 */
import { chromium, webkit, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/sprint-07/screenshots");
fs.mkdirSync(OUT, { recursive: true });
const results = [];
const failures = [];

function record(row) {
  results.push(row);
  console.log(
    `${row.ok ? "PASS" : "FAIL"}  ${row.engine}/${row.viewport}  ${row.step}${row.detail ? ` — ${row.detail}` : ""}`,
  );
  if (!row.ok) failures.push(row);
}

async function settle(page, ms = 500) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

async function shot(page, name) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: false });
}

async function noOverflow(page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth - doc.clientWidth;
  });
  assert.ok(overflow <= 1, `horizontal overflow ${overflow}px`);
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
      record({
        ok: true,
        engine,
        viewport: vp,
        step: name,
        detail: typeof detail === "string" ? detail : undefined,
      });
    } catch (err) {
      record({
        ok: false,
        engine,
        viewport: vp,
        step: name,
        detail: String(err?.message || err).slice(0, 360),
      });
    }
  };

  await step("observatory studio is compact and purposeful", async () => {
    await page.goto(`${BASE}/observatory`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    const text = await page.locator("body").innerText();
    assert.match(text, /Ideas and investigations still forming — research as it exists before it becomes a map/);
    assert.match(text, /Under study/i);
    assert.match(text, /What lies beneath the words we inherit/);
    assert.match(text, /Field journal/i);
    assert.equal(await page.locator("#studio-investigations").count(), 0);
    assert.doesNotMatch(text, /The Architecture of Trust/);
    assert.equal(await page.locator("details.obs-archive").getAttribute("open"), null);
    await noOverflow(page);
    const height = await page.locator(".sanctuary-obs__media").evaluate((el) => el.getBoundingClientRect().height);
    assert.ok(height < 520, `entrance too tall: ${height}`);
    await shot(page, `${prefix}-obs`);
  });

  await step("enter The Text library", async () => {
    await page.getByRole("link", { name: /The Text/i }).first().click();
    await settle(page);
    assert.ok(page.url().includes("/observatory/the-text"));
    assert.match(await page.locator("body").innerText(), /Passage library/i);
    assert.match(await page.locator("body").innerText(), /We encounter ancient texts through layers of language/);
    await page.getByRole("button", { name: "Hebrew" }).click();
    await settle(page, 200);
    assert.equal(await page.locator(".obs-library a").count(), 3);
    await page.getByRole("button", { name: "Greek" }).click();
    assert.equal(await page.locator(".obs-library a").count(), 1);
    await page.getByLabel("Search passages").fill("no-such-passage");
    assert.match(await page.locator("body").innerText(), /No passage matches/);
    await page.getByLabel("Search passages").fill("");
    await page.getByRole("button", { name: "All" }).click();
    await noOverflow(page);
    await shot(page, `${prefix}-library`);
  });

  await step("Genesis 2:7 study layers, word, and audio control", async () => {
    await page.goto(`${BASE}/observatory/the-text/genesis-2-7#interpretation`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 700);
    const interp = page.getByRole("tab", { name: "Interpretations" });
    assert.equal(await interp.getAttribute("aria-selected"), "true");
    assert.match(await page.locator("body").innerText(), /Jewish/i);
    assert.match(await page.locator("body").innerText(), /Genesis 2:7/);
    const hebrew = await page.locator(".obs-text-original__line").getAttribute("dir");
    assert.equal(hebrew, "rtl");
    const word = page.locator(".obs-text-original__word").first();
    const surface = (await word.innerText()).trim();
    await word.click();
    await settle(page, 250);
    const panel = page.locator(".obs-text-panel");
    assert.ok(await panel.count());
    assert.match(await panel.innerText(), new RegExp(surface));
    await shot(page, `${prefix}-genesis27`);
    await page.getByRole("tab", { name: "Translations" }).click();
    await settle(page, 200);
    assert.ok(await page.locator(".obs-text-compare, select, .obs-text-compare__select").count());
    await page.getByRole("tab", { name: "Sources" }).click();
    await settle(page, 200);
    assert.match(await page.locator("body").innerText(), /What remains open/i);
    assert.match(await page.locator("body").innerText(), /Sources cited/i);
    await page.keyboard.press("ArrowLeft");
    await noOverflow(page);
  });

  await step("Greek word on John and related passage", async () => {
    await page.goto(`${BASE}/observatory/the-text/john-1-1-5`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page);
    assert.equal(await page.locator(".obs-text-original__line").getAttribute("dir"), "ltr");
    await page.locator(".obs-text-original__word").first().click();
    await settle(page, 200);
    assert.ok(await page.locator(".obs-text-panel").count());
    await page.getByRole("tab", { name: "Related" }).click();
    const follow = page.getByRole("link", { name: /Open Genesis/i }).first();
    if (await follow.count()) {
      await follow.click();
      await settle(page);
      assert.match(page.url(), /\/observatory\/the-text\//);
    }
    await noOverflow(page);
    await shot(page, `${prefix}-john`);
  });

  await browser.close();
}

const iphone = devices["iPhone 13"];
await run("chromium", chromium, { viewport: { width: 1280, height: 800 } }, "s072-desktop");
await run("webkit", webkit, { ...iphone, viewport: { width: 390, height: 664 } }, "s072-mobile");

const passed = results.filter((row) => row.ok).length;
console.log(`\n${passed}/${results.length} passed`);
if (failures.length) process.exit(1);
