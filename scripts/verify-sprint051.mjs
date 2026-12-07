/**
 * Sprint 05.1 release-readiness click-through QA.
 * PLAYWRIGHT_CHROMIUM_USE_HEADLESS_SHELL=0 node scripts/verify-sprint051.mjs
 */
import { chromium, webkit, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/sprint-05.1/screenshots");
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

async function fontFamily(page, sel) {
  return page.evaluate((selector) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    return getComputedStyle(el).fontFamily;
  }, sel);
}

function assertsSanctuaryFace(family, kind) {
  assert.ok(family, `${kind}: missing element`);
  const f = family.toLowerCase();
  if (kind === "display") assert.match(f, /cormorant/, `display expected Cormorant, got ${family}`);
  if (kind === "reading") assert.match(f, /ebgaramond|eb garamond/, `reading expected EB Garamond, got ${family}`);
  if (kind === "label") assert.match(f, /cinzel/, `label expected Cinzel, got ${family}`);
  if (kind === "hebrew") assert.match(f, /hebrew|noto/, `hebrew face expected, got ${family}`);
}

async function run(engine, browserType, ctx, prefix) {
  const browser = await launchBrowser(browserType);
  const context = await browser.newContext(ctx);
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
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
        detail: String(err?.message || err).slice(0, 320),
      });
    }
  };

  await step("home byline + composition", async () => {
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary").count());
    assert.ok(await page.locator(".sanctuary-home__title").count());
    assert.ok(await page.locator(".sanctuary-home__lede").count());
    assert.ok(
      await page.getByRole("link", { name: /An evolving body of work by Chelsea M\. Thacker/i }).count(),
    );
    assert.equal(await page.getByRole("link", { name: /^About the author$/i }).count(), 0);
    assert.ok(await page.getByRole("link", { name: /Follow on Substack/i }).count());
    await shot(page, `${prefix}-01-home`);
  });

  await step("about introduction", async () => {
    await page.goto(`${BASE}/about`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    const body = await page.locator(".sanctuary-reading__text").innerText();
    assert.match(body, /I’m Chelsea M\. Thacker|I'm Chelsea M\. Thacker/);
    assert.match(body, /ongoing investigation into the patterns, relationships, and conditions/);
    await shot(page, `${prefix}-02-about`);
  });

  await step("atlas search + models", async () => {
    await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    assert.equal(await page.locator(".the-void").count(), 0);
    assert.ok(
      (await page.locator('a[href="/evolutionary-spiral"]').count()) > 0 ||
        (await page.getByRole("link", { name: /Models.*Instruments/i }).count()) > 0,
    );
    const searchBtn = page.locator(".sanctuary-nav__search, button:has-text('Search')").first();
    assert.ok(await searchBtn.count(), "search control missing");
    await searchBtn.click();
    await settle(page, 500);
    assert.ok((await page.getByRole("dialog").count()) + (await page.locator("[role='dialog']").count()) > 0);
    await page.keyboard.press("Escape");
    await shot(page, `${prefix}-03-atlas`);
  });

  await step("question deep link journey", async () => {
    await page.goto(`${BASE}/atlas?question=inhabit-time`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 1400);
    const hasJourney =
      (await page.locator(".atlas-journey, [data-journey], .sanctuary-journey").count()) > 0 ||
      (await page.getByText(/inhabit|time/i).count()) > 0;
    assert.ok(hasJourney, "journey surface missing");
    await shot(page, `${prefix}-04-journey`);
  });

  await step("evolutionary spiral", async () => {
    await page.goto(`${BASE}/evolutionary-spiral`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 1200);
    assert.ok(await page.locator(".sanctuary-instrument, .lt-sanctuary-fonts").count());
    await shot(page, `${prefix}-05-spiral`);
  });

  await step("the text typography + hebrew", async () => {
    await page.goto(`${BASE}/observatory/the-text`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 1000);
    assertsSanctuaryFace(await fontFamily(page, ".obs-studio__file-title, h1"), "display");
    await page.goto(`${BASE}/observatory/the-text/genesis-1-1-5`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 1200);
    assertsSanctuaryFace(await fontFamily(page, ".obs-studio__file-title"), "display");
    assertsSanctuaryFace(await fontFamily(page, ".obs-text-english__quote"), "reading");
    assertsSanctuaryFace(await fontFamily(page, ".obs-text-section__stratum"), "label");
    const reveal = page.getByRole("button", { name: /Look beneath the translation/i });
    if (await reveal.count()) {
      await reveal.click();
      await settle(page, 800);
    }
    const hebrewSel = ".obs-text-original__line";
    if (await page.locator(hebrewSel).count()) {
      assertsSanctuaryFace(await fontFamily(page, hebrewSel), "hebrew");
    }
    await shot(page, `${prefix}-06-the-text`);
  });

  await step("essays + books + visual-maps retired", async () => {
    await page.goto(`${BASE}/essays`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator("a[href*='/essays/']").count());
    await shot(page, `${prefix}-07-essays`);

    await page.goto(`${BASE}/atlas/charts`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok((await page.locator("body").count()) > 0);

    const res = await page.goto(`${BASE}/visual-maps`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 600);
    const url = page.url();
    assert.ok(
      /\/inquiry(\/?|$|\?)/.test(url) || (res && res.status() >= 300 && res.status() < 400),
      `Visual Maps should redirect to inquiry; landed ${url}`,
    );
  });

  await step("nav rooms + console clean", async () => {
    for (const route of ["/", "/observatory", "/inquiry", "/search"]) {
      await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded", timeout: 60000 });
      await settle(page, 500);
      assert.ok(await page.locator("body").count());
    }
    const serious = consoleErrors.filter(
      (e) => !/favicon|Download the React DevTools|hydration/i.test(e),
    );
    assert.equal(serious.length, 0, `console errors: ${serious.slice(0, 3).join(" | ")}`);
  });

  await browser.close();
}

const desktop = { viewport: { width: 1280, height: 800 } };
const mobile = devices["iPhone 12"];

await run("chromium", chromium, desktop, "chromium-desktop");
await run("chromium", chromium, { ...mobile, viewport: { width: 390, height: 664 } }, "chromium-mobile");
await run("webkit", webkit, desktop, "webkit-desktop");
await run("webkit", webkit, { ...mobile, viewport: { width: 390, height: 664 } }, "webkit-mobile");

const md = [
  "# Sprint 05.1 — Click-through QA",
  "",
  `Verified against \`${BASE}\`.`,
  "",
  "| Engine | Viewport | Step | Result | Detail |",
  "|---|---|---|---|---|",
  ...results.map(
    (r) =>
      `| ${r.engine} | ${r.viewport} | ${r.step} | ${r.ok ? "PASS" : "FAIL"} | ${r.detail ?? ""} |`,
  ),
  "",
  `Totals: ${results.filter((r) => r.ok).length} pass / ${failures.length} fail / ${results.length} steps.`,
  "",
].join("\n");
fs.writeFileSync("docs/references/sprint-05.1/qa-clickthrough-results.md", md);

console.log(`\n${results.filter((r) => r.ok).length}/${results.length} PASS`);
if (failures.length) process.exit(1);
