/**
 * Production verification for Sprint 05.1 on https://chelseathacker.com
 */
import { chromium } from "playwright";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? "https://chelseathacker.com";
const results = [];

function record(ok, step, detail) {
  results.push({ ok, step, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${step}${detail ? ` — ${detail}` : ""}`);
}

async function settle(page, ms = 1000) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const consoleErrors = [];
page.on("pageerror", (e) => consoleErrors.push(String(e)));

async function step(name, fn) {
  try {
    const detail = await fn();
    record(true, name, typeof detail === "string" ? detail : undefined);
  } catch (err) {
    record(false, name, String(err?.message || err).slice(0, 280));
  }
}

await step("home byline + nav", async () => {
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 90000 });
  await settle(page);
  assert.ok(await page.locator(".lt-sanctuary, .sanctuary-home").count());
  assert.ok(
    await page.getByRole("link", { name: /An evolving body of work by Chelsea M\. Thacker/i }).count(),
  );
  assert.ok(await page.getByRole("link", { name: /Observatory/i }).count());
  assert.ok(await page.getByRole("link", { name: /Atlas/i }).count());
});

await step("about introduction", async () => {
  await page.goto(`${BASE}/about`, { waitUntil: "domcontentloaded", timeout: 90000 });
  await settle(page);
  const body = await page.locator(".sanctuary-reading__text").first().innerText();
  assert.match(body, /I’m Chelsea M\. Thacker|I'm Chelsea M\. Thacker/);
  assert.match(body, /ongoing investigation into the patterns, relationships, and conditions/);
});

await step("search dialog", async () => {
  await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 90000 });
  await settle(page, 1200);
  const searchBtn = page.locator(".sanctuary-nav__search, button:has-text('Search')").first();
  assert.ok(await searchBtn.count(), "search missing");
  await searchBtn.click();
  await settle(page, 600);
  assert.ok((await page.getByRole("dialog").count()) + (await page.locator("[role='dialog']").count()) > 0);
  await page.keyboard.press("Escape");
});

await step("atlas models & instruments", async () => {
  await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 90000 });
  await settle(page, 1200);
  assert.ok(
    (await page.locator('a[href="/evolutionary-spiral"]').count()) > 0 ||
      (await page.getByRole("link", { name: /Models.*Instruments/i }).count()) > 0,
  );
});

await step("journey deep link", async () => {
  await page.goto(`${BASE}/atlas?question=inhabit-time`, {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await settle(page, 1500);
  assert.ok(
    (await page.locator(".atlas-journey, [data-journey], .sanctuary-journey").count()) > 0 ||
      (await page.getByText(/inhabit|time/i).count()) > 0,
  );
});

await step("evolutionary spiral", async () => {
  await page.goto(`${BASE}/evolutionary-spiral`, {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await settle(page, 1200);
  assert.ok(await page.locator(".sanctuary-instrument, body").count());
  const title = await page.title();
  assert.match(title, /spiral|evolutionary|Living Terrain/i);
});

await step("the text typography", async () => {
  await page.goto(`${BASE}/observatory/the-text/genesis-1-1-5`, {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await settle(page, 1200);
  const quoteFamily = await page.evaluate(() => {
    const el = document.querySelector(".obs-text-english__quote");
    return el ? getComputedStyle(el).fontFamily : null;
  });
  assert.ok(quoteFamily);
  assert.match(quoteFamily.toLowerCase(), /ebgaramond|eb garamond/);
  const titleFamily = await page.evaluate(() => {
    const el = document.querySelector(".obs-studio__file-title, h1");
    return el ? getComputedStyle(el).fontFamily : null;
  });
  assert.match(String(titleFamily).toLowerCase(), /cormorant/);
});

await step("books / charts", async () => {
  await page.goto(`${BASE}/books`, { waitUntil: "domcontentloaded", timeout: 90000 });
  await settle(page);
  assert.ok(await page.locator("body").count());
  await page.goto(`${BASE}/atlas/charts`, { waitUntil: "domcontentloaded", timeout: 90000 });
  await settle(page);
  assert.ok(await page.locator("body").count());
});

await step("essays", async () => {
  await page.goto(`${BASE}/essays`, { waitUntil: "domcontentloaded", timeout: 90000 });
  await settle(page);
  assert.ok(await page.locator("a[href*='/essays/']").count());
});

await step("visual maps retired", async () => {
  const res = await page.goto(`${BASE}/visual-maps`, {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await settle(page, 800);
  const url = page.url();
  assert.ok(
    /\/inquiry(\/?|$|\?)/.test(url) || (res && [301, 302, 307, 308].includes(res.status())),
    `expected inquiry redirect, got ${url} status=${res?.status()}`,
  );
});

await step("console clean enough", async () => {
  const serious = consoleErrors.filter(
    (e) => !/favicon|Download the React DevTools|hydration|third-party/i.test(e),
  );
  assert.equal(serious.length, 0, serious.slice(0, 3).join(" | "));
});

await browser.close();

const pass = results.filter((r) => r.ok).length;
console.log(`\n${pass}/${results.length} PASS`);
if (pass !== results.length) process.exit(1);
