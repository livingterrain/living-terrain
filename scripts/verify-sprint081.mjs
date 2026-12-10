/**
 * Sprint 08.1 living instrument.
 * node scripts/verify-sprint081.mjs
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

async function settle(page, ms = 300) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

function addDays(iso, days) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

async function run(engine, browserType, contextOptions, prefix) {
  const browser = await browserType.launch({ headless: true });
  const page = await browser.newPage(contextOptions);
  await page.addInitScript(() => {
    const geo = navigator.geolocation;
    if (!geo) return;
    const original = geo.getCurrentPosition.bind(geo);
    geo.getCurrentPosition = function (...args) {
      window.__ltGeoCalls = (window.__ltGeoCalls || 0) + 1;
      return original(...args);
    };
  });
  const vp = contextOptions.viewport?.width ?? "?";
  const step = async (name, fn) => {
    try {
      await fn();
      record({ ok: true, engine, viewport: vp, step: name });
    } catch (err) {
      record({ ok: false, engine, viewport: vp, step: name, detail: String(err.message || err).slice(0, 500) });
    }
  };

  await page.goto(`${BASE}/observatory/celestial-terrain`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await settle(page);

  await step("plate, toolbar, and cycles", async () => {
    const londonToday = await page.evaluate(() => {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Europe/London",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).formatToParts(new Date());
      const value = (type) => parts.find((part) => part.type === type)?.value ?? "";
      return `${value("year")}-${value("month")}-${value("day")}`;
    });
    await page.waitForFunction(
      (expected) => document.querySelector("input[type=date]")?.value === expected,
      londonToday,
      { timeout: 5000 },
    );
    assert.equal(await page.evaluate(() => window.__ltGeoCalls || 0), 0);
    assert.equal(await page.locator(".celestial-plate__mark").count(), 9);
    assert.equal(await page.locator(".celestial-cycle").count(), 4);
    const text = await page.locator("body").innerText();
    assert.match(text, /tropical sectors of 30°/i);
    assert.match(text, /not constellations/i);
    assert.doesNotMatch(text, /this slice|publication inventory|Substack registry/i);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    assert.ok(overflow <= 1, `overflow ${overflow}`);
    await page.locator(".celestial-toolbar").scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(OUT, `${prefix}-toolbar.png`) });
    await page.locator(".celestial-plate__field").scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(OUT, `${prefix}-plate.png`) });
    await page.locator(".celestial-cycle__sequence").scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(OUT, `${prefix}-cycles.png`) });
  });

  await step("playback stays still until play", async () => {
    await page.locator("input[type=date]").fill("2024-06-21");
    await settle(page, 200);
    const before = await page.locator("input[type=date]").inputValue();
    await page.waitForTimeout(1000);
    assert.equal(await page.locator("input[type=date]").inputValue(), before);
    await page.getByRole("radio", { name: "One week" }).check();
    await page.getByRole("button", { name: "Play" }).click();
    await page.waitForTimeout(1100);
    const playing = await page.locator("input[type=date]").inputValue();
    assert.equal(playing, addDays(before, 7));
    await page.getByRole("button", { name: "Pause" }).click();
    await page.waitForTimeout(1000);
    assert.equal(await page.locator("input[type=date]").inputValue(), playing);
  });

  await step("body folios stay with the research layers", async () => {
    assert.match(await page.locator(".celestial-object h2").innerText(), /selected body/i);
    assert.match(await page.locator("#celestial-layer").innerText(), /695,700 km/);
    assert.match(await page.locator("#celestial-layer").innerText(), /astronomical measure/i);
    await page.locator(".celestial-list").getByRole("button", { name: /^Jupiter / }).click();
    await page.getByRole("tab", { name: "The Interpreted Sky" }).click();
    let layer = await page.locator("#celestial-layer").innerText();
    assert.match(layer, /temperate/);
    assert.match(layer, /1610/);
    assert.match(layer, /Babylonian signs/);
    await page.locator(".celestial-list").getByRole("button", { name: /^Mercury / }).click();
    assert.match(await page.locator(".celestial-object").innerText(), /has not been written/i);
    assert.doesNotMatch(await page.locator("#celestial-layer").innerText(), /71,492 km/);
    await page.getByRole("tab", { name: "The Measured Sky" }).click();
    assert.match(await page.locator(".celestial-object h3").innerText(), /Mercury/);
  });

  await step("layers keep the selected body", async () => {
    await page.locator("input[type=date]").fill("2024-06-21");
    await page.locator(".celestial-list").getByRole("button", { name: /^Mars / }).click();
    for (const tab of ["The Living World", "The Interpreted Sky", "The Measured Sky"]) {
      await page.getByRole("tab", { name: tab }).click();
      assert.match(await page.locator(".celestial-object h3").innerText(), /Mars/);
    }
    await page.locator(".celestial-reading").scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(OUT, `${prefix}-measured.png`) });
    await page.getByRole("tab", { name: "The Living World" }).click();
    await page.screenshot({ path: path.join(OUT, `${prefix}-living.png`) });
    await page.getByRole("tab", { name: "The Interpreted Sky" }).click();
    assert.match(await page.locator("#celestial-layer").innerText(), /Babylonian signs/);
    assert.match(await page.locator("#celestial-layer").innerText(), /agricultural stellar calendar/i);
    await page.screenshot({ path: path.join(OUT, `${prefix}-interpreted.png`) });
  });

  await step("marker stays on its longitude", async () => {
    const moon = page.getByRole("button", { name: /Moon, ecliptic longitude/i });
    const longitude = Number(await moon.getAttribute("data-longitude"));
    const placed = await moon.evaluate((element) => {
      const parent = element.parentElement.getBoundingClientRect();
      const box = element.getBoundingClientRect();
      return {
        x: (box.left + box.width / 2 - parent.left) / parent.width,
        y: (box.top + box.height / 2 - parent.top) / parent.height,
      };
    });
    const radius = 176 / 640;
    const radians = (longitude * Math.PI) / 180;
    assert.ok(Math.abs(placed.x - (0.5 + radius * Math.cos(radians))) < 0.02, `x ${placed.x}`);
    assert.ok(Math.abs(placed.y - (0.5 - radius * Math.sin(radians))) < 0.02, `y ${placed.y}`);
  });

  await step("keyboard reaches the plate and the year", async () => {
    const saturn = page.locator(".celestial-list").getByRole("button", { name: /^Saturn / });
    await saturn.focus();
    await page.keyboard.press("Enter");
    assert.match(await page.locator(".celestial-object h3").innerText(), /Saturn/);
    const year = page.getByRole("slider", { name: /Through this year/i });
    await year.focus();
    await page.keyboard.press("ArrowRight");
    assert.match(await page.locator("input[type=date]").inputValue(), /^\d{4}-\d{2}-\d{2}$/);
  });

  await step("observation location and clock", async () => {
    await page.locator("input[type=time]").fill("15:40");
    await page.locator("input[type=date]").fill("2024-06-21");
    await page.getByRole("button", { name: "Today", exact: true }).click();
    await settle(page, 150);
    assert.equal(await page.locator("input[type=time]").inputValue(), "15:40");
    assert.notEqual(await page.locator("input[type=date]").inputValue(), "2024-06-21");
    await page.getByRole("button", { name: "Now", exact: true }).click();
    await settle(page, 150);
    const shown = await page.locator("input[type=time]").inputValue();
    const expected = await page.evaluate(() => {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/London",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const hour = parts.find((part) => part.type === "hour")?.value ?? "00";
      const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
      return `${hour}:${minute}`;
    });
    const toMinutes = (value) => {
      const [hour, minute] = value.split(":").map(Number);
      return hour * 60 + minute;
    };
    const gap = Math.abs(toMinutes(shown) - toMinutes(expected));
    assert.ok(gap <= 1 || gap >= 1439, `${shown} vs ${expected}`);
    assert.match(await page.locator(".celestial-reference").innerText(), /UTC/);
    const foreign = [];
    const host = new URL(BASE).host;
    const onRequest = (request) => {
      try {
        if (new URL(request.url()).host !== host) foreign.push(request.url());
      } catch {
        foreign.push(request.url());
      }
    };
    page.on("request", onRequest);
    await page.getByRole("combobox", { name: /Observation location/i }).fill("Commercial Point, Ohio");
    await page.getByRole("option", { name: "Commercial Point, Ohio, United States" }).click();
    await settle(page, 150);
    let text = await page.locator("body").innerText();
    assert.match(text, /Commercial Point, Ohio, United States/);
    assert.match(text, /America\/New_York/);
    const commercialLat = await page.getByRole("textbox", { name: "Latitude", exact: true }).inputValue();
    assert.ok(Math.abs(Number(commercialLat) - 39.7684) < 0.001, commercialLat);
    await page.getByRole("combobox", { name: /Observation location/i }).fill("London, Ohio");
    await page.getByRole("option", { name: "London, Ohio, United States" }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /London, Ohio, United States/);
    assert.match(text, /America\/New_York/);
    assert.doesNotMatch(text, /Europe\/London/);
    await page.getByRole("combobox", { name: /Observation location/i }).fill("Columbus, Ohio");
    await page.getByRole("option", { name: "Columbus, Ohio, United States", exact: true }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /Columbus, Ohio, United States/);
    await page.getByRole("combobox", { name: /Observation location/i }).fill("Giethoorn, Netherlands");
    await page.getByRole("option", { name: "Giethoorn, Overijssel, Netherlands" }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /Giethoorn, Overijssel, Netherlands/);
    assert.match(text, /Europe\/Amsterdam/);
    await page.getByRole("combobox", { name: /Observation location/i }).fill("Reine, Norway");
    await page.getByRole("option", { name: "Reine, Nordland, Norway" }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /Reine, Nordland, Norway/);
    assert.match(text, /Europe\/Oslo/);
    await page.locator("input[type=date]").fill("2024-06-21");
    await page.getByRole("combobox", { name: /Observation location/i }).fill("Longyearbyen");
    await page.getByRole("option", { name: "Longyearbyen, Svalbard, Svalbard & Jan Mayen" }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /24h 00m/);
    assert.match(text, /Polar day/);
    await page.locator("input[type=date]").fill("2024-12-21");
    text = await page.locator("body").innerText();
    assert.match(text, /0h 00m/);
    assert.match(text, /Polar night/);
    await page.getByRole("combobox", { name: /Observation location/i }).fill("Xyzzyqq");
    await page.getByText("No place matches that name.").waitFor({ timeout: 12000 });
    await page.getByRole("combobox", { name: /Observation location/i }).fill("Paris, France");
    await page.getByRole("option", { name: "Paris, Île-de-France, France", exact: true }).click();
    await settle(page, 150);
    page.off("request", onRequest);
    assert.deepEqual(foreign, []);
    text = await page.locator("body").innerText();
    assert.match(text, /Paris, Île-de-France, France/);
    assert.match(text, /Europe\/Paris/);
    await page.getByRole("textbox", { name: "Latitude", exact: true }).fill("91");
    await page.getByRole("textbox", { name: "Longitude", exact: true }).fill("0");
    await page.getByRole("button", { name: "Set", exact: true }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /90° S to 90° N/);
    assert.match(text, /Europe\/Paris/);
    await page.getByRole("button", { name: "Sydney Observatory" }).click();
    text = await page.locator("body").innerText();
    assert.match(text, /Sydney Observatory/);
    assert.match(text, /33\.8599° S/);
    await page.getByRole("button", { name: "Use my location" }).click();
    await page.getByText("The browser did not share a location.").waitFor({ timeout: 12000 });
    assert.equal(await page.evaluate(() => window.__ltGeoCalls || 0), 1);
  });

  await browser.close();
}

const browser = await chromium.launch({ headless: true });
const reduced = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
try {
  await reduced.goto(`${BASE}/observatory/celestial-terrain`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await reduced.locator("input[type=date]").fill("2024-03-01");
  const before = await reduced.locator("input[type=date]").inputValue();
  await reduced.getByRole("radio", { name: "One day" }).check();
  await reduced.getByRole("button", { name: "Play" }).click();
  await reduced.waitForTimeout(1500);
  const after = await reduced.locator("input[type=date]").inputValue();
  assert.notEqual(after, before);
  const transition = await reduced.locator(".celestial-plate__mark").first().evaluate((element) => getComputedStyle(element).transitionDuration);
  assert.ok(Number.parseFloat(transition) < 0.05, transition);
  await reduced.getByRole("button", { name: "Pause" }).click();
  record({ ok: true, engine: "chromium", viewport: 1280, step: "reduced motion still steps on play" });
} catch (err) {
  record({
    ok: false,
    engine: "chromium",
    viewport: 1280,
    step: "reduced motion still steps on play",
    detail: String(err.message || err).slice(0, 500),
  });
}
await browser.close();

await run("chromium", chromium, { viewport: { width: 1280, height: 900 } }, "s081-desktop");
await run("webkit", webkit, { ...devices["iPhone 13"], viewport: { width: 390, height: 700 } }, "s081-mobile");

const geoBrowser = await chromium.launch({ headless: true });
const geoContext = await geoBrowser.newContext({
  viewport: { width: 1280, height: 800 },
  geolocation: { latitude: 39.7684, longitude: -83.05713 },
  permissions: ["geolocation"],
});
const geoPage = await geoContext.newPage();
await geoPage.addInitScript(() => {
  const geo = navigator.geolocation;
  if (!geo) return;
  const original = geo.getCurrentPosition.bind(geo);
  geo.getCurrentPosition = function (...args) {
    window.__ltGeoCalls = (window.__ltGeoCalls || 0) + 1;
    return original(...args);
  };
});
try {
  const placeRequests = [];
  geoPage.on("request", (request) => {
    if (request.url().includes("/api/observatory/places")) placeRequests.push(new URL(request.url()).search);
  });
  await geoPage.goto(`${BASE}/observatory/celestial-terrain`, { waitUntil: "domcontentloaded", timeout: 60000 });
  assert.equal(await geoPage.evaluate(() => window.__ltGeoCalls || 0), 0);
  assert.doesNotMatch(await geoPage.locator("body").innerText(), /Current location/);
  await geoPage.getByRole("button", { name: "Use my location" }).click();
  await geoPage.locator(".celestial-reference__place", { hasText: "Current location" }).waitFor({ timeout: 15000 });
  await geoPage.getByText("Near Commercial Point, Ohio, United States").waitFor({ timeout: 15000 });
  const reference = await geoPage.locator(".celestial-reference").innerText();
  assert.match(reference, /Current location/);
  assert.match(reference, /39\.7684° N/);
  assert.match(reference, /83\.0571° W/);
  assert.match(reference, /America\/New_York/);
  const lat = await geoPage.getByRole("textbox", { name: "Latitude", exact: true }).inputValue();
  const lon = await geoPage.getByRole("textbox", { name: "Longitude", exact: true }).inputValue();
  assert.ok(Math.abs(Number(lat) - 39.7684) < 0.0001, lat);
  assert.ok(Math.abs(Number(lon) + 83.05713) < 0.0001, lon);
  assert.equal(await geoPage.evaluate(() => window.__ltGeoCalls || 0), 1);
  assert.ok(placeRequests.some((search) => search.includes("cells=")));
  for (const search of placeRequests) {
    assert.doesNotMatch(search, /39\.7684|-83\.057|latitude|longitude/);
  }
  record({ ok: true, engine: "chromium", viewport: 1280, step: "current location stays on the page" });
} catch (err) {
  record({
    ok: false,
    engine: "chromium",
    viewport: 1280,
    step: "current location stays on the page",
    detail: String(err.message || err).slice(0, 500),
  });
}
await geoBrowser.close();

const passed = results.filter((row) => row.ok).length;
console.log(`\n${passed}/${results.length} passed`);
if (failures.length) process.exit(1);
