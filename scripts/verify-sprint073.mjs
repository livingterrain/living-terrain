/**
 * Sprint 07.3 scholarly sanctuary click-through.
 * node scripts/verify-sprint073.mjs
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
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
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
      record({ ok: true, engine, viewport: vp, step: name, detail: typeof detail === "string" ? detail : undefined });
    } catch (err) {
      record({
        ok: false,
        engine,
        viewport: vp,
        step: name,
        detail: String(err?.message || err).slice(0, 400),
      });
    }
  };

  await step("observatory plate and journal credit", async () => {
    await page.goto(`${BASE}/observatory`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    const text = await page.locator("body").innerText();
    assert.match(text, /Ideas and investigations still forming — research as it exists before it becomes a map/);
    assert.match(text, /August 11, 2026/);
    assert.match(text, /Chelsea M\. Thacker/);
    assert.doesNotMatch(text, /authenticated fragment/i);
    assert.equal(await page.locator("#studio-investigations").count(), 0);
    assert.doesNotMatch(text, /The Architecture of Trust|What Systems Preserve|The Grammar of Silence|Constraint as Companion/);
    assert.match(text, /Under study/i);
    assert.match(text, /Field journal/i);
    assert.equal(await page.locator(".obs-instrument-plate img").count(), 2);
    assert.equal(await page.getByRole("link", { name: /The Celestial Terrain/i }).count(), 1);
    assert.equal(await page.locator("details.obs-archive").getAttribute("open"), null);
    await noOverflow(page);
    await shot(page, `${prefix}-obs`);
    await page.locator("a.obs-instrument-plate[href='/observatory/the-text']").scrollIntoViewIfNeeded();
    await page.locator("#obs-field").scrollIntoViewIfNeeded();
    await shot(page, `${prefix}-journal`);
    const sitemap = await (await page.request.get(`${BASE}/sitemap.xml`)).text();
    assert.doesNotMatch(sitemap, /observatory\/growing/);
    const withheld = await page.request.get(`${BASE}/observatory/growing/the-architecture-of-trust`);
    assert.equal(withheld.status(), 404);
    const forming = await page.request.get(`${BASE}/observatory/growing`);
    assert.equal(forming.status(), 404);
    await page.goto(`${BASE}/search`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    await page.locator(".sanctuary-search__field").fill("Architecture of Trust");
    await settle(page, 200);
    const searchText = await page.locator("body").innerText();
    assert.match(searchText, /No results found/i);
    assert.doesNotMatch(searchText, /\/observatory\/growing/);
  });

  await step("text entrance and catalogue", async () => {
    await page.goto(`${BASE}/observatory/the-text`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    const text = await page.locator("body").innerText();
    assert.match(text, /What lies beneath the words we inherit\?/);
    assert.match(text, /Return to the language\. Explore its possibilities\. Leave room for what remains unknown\./);
    assert.match(text, /Hebrew · Torah/i);
    assert.match(text, /Greek · Gospel/i);
    assert.match(text, /No\. 01/i);
    assert.doesNotMatch(text, /\bREADY\b/);
    assert.equal(await page.locator(".obs-text-entrance__plate img").count(), 1);
    const listen = page.getByRole("button", { name: /Listen/i });
    const box = await listen.boundingBox();
    assert.ok(box && box.x < 900, "Listen should sit with the entrance, not a detached edge");
    await page.getByRole("button", { name: "Hebrew" }).click();
    assert.equal(await page.locator(".obs-library a").count(), 3);
    await page.getByRole("button", { name: "Greek" }).click();
    assert.equal(await page.locator(".obs-library a").count(), 1);
    await page.getByRole("button", { name: "All" }).click();
    await page.getByLabel("Search passages").fill("breath");
    assert.ok(await page.locator(".obs-library a").count() >= 1);
    await page.getByLabel("Search passages").fill("no-such-passage");
    assert.match(await page.locator("body").innerText(), /No passage matches/);
    await page.getByLabel("Search passages").fill("");
    await page.getByRole("button", { name: "All" }).click();
    await noOverflow(page);
    await shot(page, `${prefix}-library`);
    await shot(page, `${prefix}-entrance`);
  });

  await step("Genesis 1 Hebrew stays in the manuscript", async () => {
    await page.goto(`${BASE}/observatory/the-text/genesis-1-1-5`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    const line = page.locator(".obs-text-original__line");
    assert.equal(await line.getAttribute("dir"), "rtl");
    const top = await line.evaluate((el) => el.getBoundingClientRect().top);
    const english = await page.locator(".obs-study__english").evaluate((el) => el.getBoundingClientRect().top);
    assert.ok(top < english, `Hebrew should precede English (${top} vs ${english})`);
    const sticky = await page.locator(".obs-study__manuscript").evaluate((el) => getComputedStyle(el).position);
    assert.notEqual(sticky, "sticky");
    await noOverflow(page);
    await shot(page, `${prefix}-genesis11`);
  });

  await step("Genesis 2:7 word, evidence, and listen", async () => {
    await page.goto(`${BASE}/observatory/the-text/genesis-2-7#interpretation`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 700);
    assert.equal(await page.getByRole("tab", { name: "Interpretations" }).getAttribute("aria-selected"), "true");
    assert.match(await page.locator("body").innerText(), /Jewish/);
    const word = page.locator(".obs-text-original__word").first();
    const surface = (await word.innerText()).trim();
    await word.click();
    await settle(page, 400);
    const panel = page.locator(".obs-text-panel");
    assert.match(await panel.innerText(), new RegExp(surface));
    const listen = page.locator(".obs-study__controls").getByRole("button", { name: /Listen/i });
    assert.equal(await listen.count(), 1);
    await shot(page, `${prefix}-genesis27`);
    assert.match(await page.locator("body").innerText(), /Rashi/);
    await page.locator(".obs-study__panel").getByRole("button", { name: "Evidence and reasoning" }).first().click();
    await settle(page, 200);
    const drawer = (await page.locator(".obs-study__panel .obs-text-evidence__drawer").first().innerText()).trim();
    assert.ok(drawer.length > 40, "evidence drawer should keep the citation");
    await noOverflow(page);
    await page.getByRole("tab", { name: "Translations" }).click();
    assert.ok(await page.locator(".obs-text-compare, select, .obs-text-compare__select").count());
    await page.getByRole("tab", { name: "Sources" }).click();
    assert.match(await page.locator("body").innerText(), /What remains open/i);
  });

  await step("John Greek word and related passage", async () => {
    await page.goto(`${BASE}/observatory/the-text/john-1-1-5`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.equal(await page.locator(".obs-text-original__line").getAttribute("dir"), "ltr");
    await page.locator(".obs-text-original__word").first().click();
    await settle(page, 300);
    assert.ok(await page.locator(".obs-text-panel").count());
    await noOverflow(page);
    await shot(page, `${prefix}-john`);
    await page.getByRole("tab", { name: "Related" }).click();
    const follow = page.getByRole("link", { name: /Open Genesis/i }).first();
    if (await follow.count()) {
      await follow.click();
      await settle(page);
      assert.match(page.url(), /\/observatory\/the-text\//);
    }
  });

  await browser.close();
}

const iphone = devices["iPhone 13"];
await run("chromium", chromium, { viewport: { width: 1280, height: 800 } }, "s073-desktop");
await run("webkit", webkit, { ...iphone, viewport: { width: 390, height: 664 } }, "s073-mobile");

const passed = results.filter((row) => row.ok).length;
console.log(`\n${passed}/${results.length} passed`);
if (failures.length) process.exit(1);
