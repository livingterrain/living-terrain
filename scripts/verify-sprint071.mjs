/**
 * Sprint 07.1 click-through.
 * node scripts/verify-sprint071.mjs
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

async function settle(page, ms = 700) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

async function shot(page, name) {
  await page.screenshot({
    path: path.join(OUT, `${name}.png`),
    fullPage: false,
  });
}

async function launchBrowser(browserType) {
  try {
    return await browserType.launch({ headless: true });
  } catch (err) {
    if (!/Executable doesn't exist|headless_shell/i.test(String(err?.message || err))) {
      throw err;
    }
    return browserType.launch({
      headless: true,
      executablePath: browserType.executablePath(),
    });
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
        detail: String(err?.message || err).slice(0, 320),
      });
    }
  };

  await step("homepage lede, byline, four questions, no Open", async () => {
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page);
    const block = page.locator(".lt-v2__investigating");
    await block.scrollIntoViewIfNeeded();
    await settle(page, 300);
    const text = await page.locator("body").innerText();
    const featured = await block.innerText();
    assert.match(text, /A place to study the living world/);
    assert.match(text, /An evolving body of work by Chelsea M\. Thacker/);
    assert.match(featured, /currently investigating/i);
    assert.doesNotMatch(featured, /\bopen\b/i);
    for (const question of [
      "What if we are studying the consequences rather than the causes?",
      "Does relationship precede the things being related?",
      "What conditions make a living system capable of flourishing?",
      "How is technology changing what we recognize as intelligence?",
    ]) {
      assert.ok(featured.includes(question), question);
    }
    assert.ok(!(await page.getByText("What happens when a boundary stops regulating exchange?").count()));
    const feedback = page.locator('a[href="/threads/feedback"]');
    await feedback.first().click();
    await settle(page);
    assert.ok(page.url().includes("/threads/feedback"));
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    await settle(page, 400);
    await page.locator('a[href="/threads/constraint"]').first().click();
    await settle(page);
    assert.ok(page.url().includes("/threads/constraint"));
    await shot(page, `${prefix}-02-constraint`);
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    await settle(page, 300);
    await page.locator(".lt-v2__investigating").scrollIntoViewIfNeeded();
    await shot(page, `${prefix}-01-home`);
  });

  await step("observatory organization, archive, no notebook claim", async () => {
    await page.goto(`${BASE}/observatory`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page);
    const text = await page.locator("body").innerText();
    assert.match(
      text,
      /Ideas and investigations still forming — research as it exists before it becomes a map/,
    );
    assert.match(text, /Investigations, field notes, instruments, and threads/);
    assert.doesNotMatch(text, /notebook/i);
    assert.ok(await page.locator('a[href="/observatory/growing"]').count());
    assert.ok(await page.locator('a[href="/observatory#obs-field"]').count());
    assert.ok(await page.locator('a[href="/observatory/the-text"]').count());
    assert.ok(await page.locator('a[href="/threads"]').count());
    assert.ok(await page.getByText("Field notes").count());
    const archive = page.locator("details.obs-studio__archive");
    assert.equal(await archive.getAttribute("open"), null);
    await archive.locator("summary").click();
    await settle(page, 300);
    assert.equal(await archive.locator("a").count(), 6);
    await shot(page, `${prefix}-03-observatory`);
    await archive.locator('a[href="/observatory/dissolving-barriers"]').click();
    await settle(page);
    assert.ok(page.url().includes("/observatory/dissolving-barriers"));
    const archived = await page.locator("body").innerText();
    assert.match(archived, /archived/i);
    assert.match(archived, /Dissolved\. Premature/);
    await shot(page, `${prefix}-04-archived`);
  });

  await step("the text copy and a passage", async () => {
    await page.goto(`${BASE}/observatory/the-text`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page);
    const text = await page.locator("body").innerText();
    assert.match(text, /What lies beneath the words we inherit\?/);
    assert.match(text, /We encounter ancient texts through layers of language/);
    assert.match(
      text,
      /Return to the language\. Explore its possibilities\. Leave room for what remains unknown\./,
    );
    assert.doesNotMatch(text, /What survives translation/);
    await shot(page, `${prefix}-05-text`);
    await page.locator('a[href="/observatory/the-text/genesis-1-1-5"]').first().click();
    await settle(page);
    assert.ok(page.url().includes("/observatory/the-text/genesis-1-1-5"));
    await shot(page, `${prefix}-06-passage`);
  });

  await step("same-work essay CTAs prefer Substack", async () => {
    await page.goto(`${BASE}/essays/the-signal-everyone-is-trying-to-replace`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page);
    const signal = page.locator(
      'a[href="https://livingterrain.substack.com/p/the-signal-everyone-is-trying-to"]',
    );
    assert.ok(await signal.count(), "e66 Substack CTA missing");
    await shot(page, `${prefix}-07-signal`);
    await page.goto(
      `${BASE}/essays/chronic-illness-is-a-paused-process-and-modern-medicine-keeps-hitting-fr`,
      { waitUntil: "domcontentloaded", timeout: 60000 },
    );
    await settle(page);
    const chronic = page.locator(
      'a[href="https://livingterrain.substack.com/p/chronic-illness-is-a-paused-process"]',
    );
    assert.ok(await chronic.count(), "e92 Substack CTA missing");
    await shot(page, `${prefix}-08-chronic`);
  });

  await step("visual maps still retired; atlas entrance remains", async () => {
    await page.goto(`${BASE}/visual-maps`, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    await settle(page);
    assert.ok(page.url().includes("/inquiry") || (await page.locator("body").innerText()).match(/Shelves|inquiry/i));
    await page.goto(`${BASE}/atlas`, { waitUntil: "domcontentloaded", timeout: 60000 });
    await settle(page, 1000);
    assert.ok(await page.locator(".lt-sanctuary, .the-void, img").count());
    await shot(page, `${prefix}-09-atlas`);
  });

  await browser.close();
}

const iphone = devices["iPhone 13"];

await run("chromium", chromium, { viewport: { width: 1280, height: 800 } }, "desktop");
await run(
  "webkit",
  webkit,
  {
    ...iphone,
    viewport: { width: 390, height: 664 },
  },
  "mobile",
);

const passed = results.filter((row) => row.ok).length;
console.log(`\n${passed}/${results.length} passed`);
if (failures.length) process.exit(1);
