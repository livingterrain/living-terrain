/**
 * Sprint 03 click-through QA — Sanctuary continuity.
 * Run: node scripts/verify-sprint03-sanctuary.mjs [baseUrl]
 * Requires: local preview (npm run dev) + playwright browsers.
 */
import { chromium, webkit, devices } from "playwright";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const BASE = process.argv[2] ?? process.env.LT_PREVIEW_URL ?? "http://127.0.0.1:3001";
const OUT = path.resolve("docs/references/sprint-03/screenshots");
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const failures = [];

function record(row) {
  results.push(row);
  const mark = row.ok ? "PASS" : "FAIL";
  console.log(`${mark}  ${row.engine}/${row.viewport}  ${row.step}${row.detail ? ` — ${row.detail}` : ""}`);
  if (!row.ok) failures.push(row);
}

async function settle(page, ms = 900) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

async function shot(page, name) {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  return path.relative(process.cwd(), file);
}

async function collectConsole(page) {
  const errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  return errors;
}

async function launchBrowser(browserType) {
  // Prefer full Chromium when headless-shell arch markers are empty/mismatched
  // in this environment (arm64 host with x64 path resolution).
  try {
    return await browserType.launch({ headless: true });
  } catch (err) {
    const msg = String(err?.message || err);
    if (!/Executable doesn't exist|headless_shell/i.test(msg)) throw err;
    const exe = browserType.executablePath();
    return browserType.launch({ headless: true, executablePath: exe });
  }
}

async function clickThrough(engineName, browserType, contextOptions, shotPrefix) {
  const browser = await launchBrowser(browserType);
  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();
  const errors = await collectConsole(page);
  const vp = `${contextOptions.viewport?.width ?? "m"}x${contextOptions.viewport?.height ?? "m"}`;

  const step = async (name, fn) => {
    try {
      const detail = await fn();
      record({
        ok: true,
        engine: engineName,
        viewport: vp,
        step: name,
        detail: typeof detail === "string" ? detail : undefined,
      });
    } catch (err) {
      record({
        ok: false,
        engine: engineName,
        viewport: vp,
        step: name,
        detail: String(err?.message || err).slice(0, 280),
      });
    }
  };

  await step("home loads sanctuary", async () => {
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.locator(".lt-sanctuary").count(), "missing .lt-sanctuary");
    await shot(page, `${shotPrefix}-01-home`);
  });

  async function openNavLink(label) {
    const desktop = page.locator(".sanctuary-nav__links a", { hasText: label });
    if ((await desktop.count()) && (await desktop.first().isVisible())) {
      await desktop.first().click();
      return;
    }
    const menu = page.getByRole("button", { name: /^Menu$/i });
    if (await menu.count()) {
      await menu.click();
      await page.waitForTimeout(200);
    }
    await page.locator(".sanctuary-nav__drawer a", { hasText: label }).first().click();
  }

  await step("nav → Observatory", async () => {
    await openNavLink("Observatory");
    await settle(page);
    assert.match(page.url(), /\/observatory\/?$/);
    assert.ok(await page.locator(".sanctuary-obs").count(), "missing sanctuary observatory");
    await shot(page, `${shotPrefix}-02-observatory`);
  });

  await step("pathway → Growing index", async () => {
    await page.getByRole("link", { name: /Investigations still forming/i }).first().click();
    await settle(page);
    assert.match(page.url(), /\/observatory\/growing\/?$/);
    assert.ok(
      await page.getByRole("heading", { name: /Investigations still forming/i }).count(),
      "growing heading missing",
    );
    await shot(page, `${shotPrefix}-03-growing`);
  });

  await step("growing detail", async () => {
    const first = page.locator('a[href^="/observatory/growing/"]').first();
    assert.ok(await first.count(), "no growing links");
    await first.click();
    await settle(page);
    assert.match(page.url(), /\/observatory\/growing\/.+/);
    await shot(page, `${shotPrefix}-04-growing-detail`);
  });

  await step("observatory observations redirect", async () => {
    await page.goto(`${BASE}/observatory/observations`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page, 1200);
    assert.match(page.url(), /\/observatory/);
    assert.ok(
      (await page.locator("#obs-field").count()) > 0 ||
        page.url().includes("#obs-field") ||
        (await page.getByRole("heading", { name: /Field observations/i }).count()) > 0,
      "obs-field / Field observations not present after redirect",
    );
  });

  await step("threads index", async () => {
    await page.goto(`${BASE}/threads`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok(await page.getByRole("heading", { name: /Threads/i }).count());
    const link = page.locator('a[href^="/threads/"]').first();
    assert.ok(await link.count(), "no thread links");
    await link.click();
    await settle(page);
    assert.match(page.url(), /\/threads\/.+/);
    await shot(page, `${shotPrefix}-05-thread`);
  });

  await step("atlas entrance sanctuary (no Phase 2.3 void)", async () => {
    await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1200);
    assert.ok(await page.locator(".sanctuary-atlas").count(), "missing sanctuary atlas");
    assert.equal(await page.locator(".the-void").count(), 0, "legacy TheVoid mounted on entrance");
    assert.equal(
      await page.locator('img[src*="living-field"]').count(),
      0,
      "Phase 2.3 living-field on sanctuary entrance",
    );
    await shot(page, `${shotPrefix}-06-atlas-entrance`);
  });

  await step("five territories open", async () => {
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
      const btn = page.locator(`button.sanctuary-territory[data-id="${id}"]`).first();
      assert.ok(await btn.count(), `territory button missing: ${id}`);
      await btn.click();
      await settle(page, 1000);
      assert.ok(
        await page.locator(".sanctuary-territory-page").count(),
        `territory interior missing for ${id}`,
      );
      assert.equal(await page.locator(".the-void").count(), 0, `void on territory ${id}`);
    }
    await shot(page, `${shotPrefix}-07-territory-last`);
  });

  await step("Enter Living Journeys → sanctuary presentation", async () => {
    await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1000);
    const enter = page.getByRole("button", { name: /Enter living journeys/i }).first();
    assert.ok(await enter.count(), "Enter living journeys missing");
    await enter.click();
    await settle(page, 1400);
    assert.ok(
      await page.locator(".sanctuary-journey").count(),
      "SanctuaryJourneyShell missing after Enter living journeys",
    );
    assert.equal(
      await page.locator(".the-void").count(),
      0,
      "legacy TheVoid after Enter living journeys",
    );
    await shot(page, `${shotPrefix}-08-journey-chooser`);
  });

  await step("start first open journey question", async () => {
    const q = page.locator("button.sanctuary-journey__question").first();
    if (!(await q.count())) {
      // fallback: any open question button inside sanctuary journey
      const alt = page.locator(".sanctuary-journey button").filter({ hasNotText: /Return/i }).first();
      assert.ok(await alt.count(), "no open journey question");
      await alt.click();
    } else {
      await q.click();
    }
    await settle(page, 1600);
    assert.ok(
      await page.locator(".sanctuary-journey").count(),
      "left sanctuary journey shell after question start",
    );
    assert.equal(await page.locator(".the-void").count(), 0, "void during sanctuary journey");
    // Concept / stop surface from protected AtlasV1 should appear
    const hasConcept =
      (await page.locator(".atlas-v1-concept, .atlas-journey, .atlas-v1").count()) > 0 ||
      (await page.locator(".sanctuary-journey").innerText()).length > 40;
    assert.ok(hasConcept, "journey content missing");
    await shot(page, `${shotPrefix}-09-journey-active`);
  });

  await step("return to sanctuary Atlas", async () => {
    const back = page.getByRole("button", { name: /Return to (the|sanctuary) Atlas/i }).first();
    if (await back.count()) {
      await back.click();
      await settle(page, 1000);
      assert.ok(await page.locator(".sanctuary-atlas").count(), "did not restore sanctuary atlas");
      assert.equal(await page.locator(".the-void").count(), 0);
      await shot(page, `${shotPrefix}-10-atlas-return`);
    } else {
      return "return control absent (non-fatal if chooser-only)";
    }
  });

  await step("shelves + writing still reachable", async () => {
    await page.goto(`${BASE}/inquiry`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok((await page.locator("body").innerText()).trim().length > 40);
    await shot(page, `${shotPrefix}-11-inquiry`);
    await page.goto(`${BASE}/essays`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok((await page.locator("body").innerText()).trim().length > 40);
    await shot(page, `${shotPrefix}-12-essays`);
  });

  await step("charted maps", async () => {
    await page.goto(`${BASE}/atlas/charts`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    assert.ok((await page.locator("body").innerText()).trim().length > 20);
    await shot(page, `${shotPrefix}-13-charts`);
  });

  await step("console clean enough", async () => {
    const severe = errors.filter(
      (e) =>
        !/favicon|Download the React DevTools|hydration|Extra attributes from the server/i.test(e),
    );
    if (severe.length) {
      throw new Error(`console/page errors: ${severe.slice(0, 3).join(" | ")}`);
    }
    return `${errors.length} raw, ${severe.length} severe`;
  });

  await context.close();
  await browser.close();
}

const desktop = { viewport: { width: 1280, height: 800 } };
const mobile = { ...devices["iPhone 13"] };

console.log(`Sprint 03 QA @ ${BASE}`);
console.log(`Screenshots → ${OUT}`);

await clickThrough("chromium", chromium, desktop, "chromium-desktop");
await clickThrough("chromium", chromium, mobile, "chromium-mobile");
await clickThrough("webkit", webkit, desktop, "webkit-desktop");
await clickThrough("webkit", webkit, mobile, "webkit-mobile");

const matrixPath = path.resolve("docs/references/sprint-03/qa-clickthrough-results.md");
const lines = [
  "# Sprint 03 — Click-through QA results",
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
  `Screenshots: \`${path.relative(process.cwd(), OUT)}/\`.`,
  "",
];
fs.writeFileSync(matrixPath, lines.join("\n"));
console.log("\nWrote", path.relative(process.cwd(), matrixPath));

if (failures.length) {
  console.error(`\n${failures.length} failure(s)`);
  process.exit(1);
}
console.log("\nAll click-through steps passed.");
