// Automated QA for the static export.
// Usage: serve ./out on a port, then: BASE=http://localhost:4173 node scripts/qa.mjs
// Checks: HTTP status of every page and every internal link/asset, horizontal
// overflow at 8 widths, console errors, images loaded, axe-core WCAG 2.2 AA,
// mobile menu keyboard behaviour, reduced-motion visibility.
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");

const BASE = process.env.BASE || "http://localhost:4173";
const OUT = "qa-output";
const WIDTHS = [375, 390, 430, 768, 1024, 1194, 1440, 1920];
const PAGES = [
  "/",
  "/work/",
  "/about/",
  "/work/message-hub/",
  "/work/multi-brand-design-system/",
  "/work/know-the-room/",
  "/work/hutch-hopp/",
  "/work/aia-plus/",
  "/work/hemas-health/",
  "/work/hutch-app/",
  "/work/hutch-sales-analytics/",
  "/work/karadana-dashboard/",
  "/work/reconnect/",
  "/this-page-does-not-exist/",
];

await mkdir(OUT, { recursive: true });
const report = { base: BASE, date: new Date().toISOString(), pages: {}, links: {}, axe: {}, menu: {}, failures: [] };
const fail = (msg) => {
  report.failures.push(msg);
  console.log("FAIL", msg);
};

const browser = await chromium.launch();

/* 1. Responsive sweep */
for (const w of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  for (const path of PAGES) {
    const errors = [];
    page.removeAllListeners("console");
    page.removeAllListeners("pageerror");
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    // scroll to trigger lazy images + reveals
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForLoadState("networkidle");
    const data = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      brokenImages: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
      h1: document.querySelectorAll("h1").length,
      title: document.title,
      hiddenReveal: [...document.querySelectorAll(".reveal:not(.is-visible)")].length,
    }));
    const key = `${path} @${w}`;
    report.pages[key] = { status: res?.status(), ...data, consoleErrors: errors };
    const expected = path.includes("does-not-exist") ? 404 : 200;
    if (res?.status() !== expected) fail(`${key}: HTTP ${res?.status()}`);
    if (data.overflow > 0) fail(`${key}: horizontal overflow ${data.overflow}px`);
    if (data.brokenImages.length) fail(`${key}: broken images ${data.brokenImages.join(", ")}`);
    if (data.h1 !== 1) fail(`${key}: ${data.h1} h1 elements`);
    if (data.hiddenReveal) fail(`${key}: ${data.hiddenReveal} reveal elements never shown`);
    // 404s from the missing-page check itself are expected
    const realErrors = errors.filter((e) => !(path.includes("does-not-exist") && e.includes("404")));
    if (realErrors.length) fail(`${key}: console errors ${realErrors.join(" | ")}`);
    if ([375, 1440].includes(w)) {
      await page.screenshot({ path: `${OUT}/${(path.replace(/\//g, "_") || "_") + w}.png`, fullPage: true });
    }
  }
  await ctx.close();
  console.log(`sweep ${w}px done`);
}

/* 2. Link + asset check (internal + external listed) */
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const internal = new Set();
  const external = new Set();
  for (const path of PAGES.slice(0, -1)) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const urls = await page.evaluate(() => [
      ...[...document.querySelectorAll("a[href]")].map((a) => a.href),
      ...[...document.querySelectorAll("img[src]")].map((i) => i.src),
      ...[...document.querySelectorAll('link[rel="icon"], meta[property="og:image"]')].map((l) => l.href || l.content),
    ]);
    for (const u of urls) {
      if (!u || u.startsWith("mailto:")) continue;
      const url = new URL(u, BASE);
      if (url.origin === new URL(BASE).origin) internal.add(url.pathname);
      else if (url.hostname.endsWith("vercel.app")) internal.add(url.pathname); // og:image absolute URL
      else external.add(url.href);
    }
  }
  for (const p of internal) {
    const r = await ctx.request.get(BASE + p);
    report.links[p] = r.status();
    if (r.status() !== 200) fail(`link ${p}: HTTP ${r.status()}`);
  }
  report.externalLinks = [...external].sort();
  await ctx.close();
  console.log(`checked ${internal.size} internal URLs; ${external.size} external URLs listed`);
}

/* 3. Accessibility: axe-core WCAG 2.0/2.1/2.2 A + AA, desktop and mobile */
for (const w of [390, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  for (const path of PAGES) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    report.axe[`${path} @${w}`] = r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help, targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
    for (const v of r.violations) fail(`axe ${path} @${w}: ${v.id} (${v.impact}) x${v.nodes.length}: ${v.nodes.slice(0, 2).map((n) => n.target.join(" ")).join(", ")}`);
  }
  await ctx.close();
}
console.log("axe done");

/* 4. Mobile menu keyboard behaviour */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  const btn = page.getByRole("button", { name: /menu/i });
  await btn.focus();
  await page.keyboard.press("Enter");
  const dialogVisible = await page.getByRole("dialog", { name: "Site menu" }).isVisible();
  const expanded = await page.locator("button[aria-controls=mobile-menu]").getAttribute("aria-expanded");
  const focusInside = await page.evaluate(() => !!document.activeElement?.closest("#mobile-menu"));
  for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
  const focusStillInside = await page.evaluate(() => !!document.activeElement?.closest("#mobile-menu") || document.activeElement?.getAttribute("aria-controls") === "mobile-menu");
  await page.keyboard.press("Escape");
  const closed = !(await page.locator("#mobile-menu").count());
  const focusReturned = await page.evaluate(() => document.activeElement?.getAttribute("aria-controls") === "mobile-menu");
  // navigate via menu
  await btn.click();
  await page.locator("#mobile-menu").getByRole("link", { name: /About/ }).click();
  await page.waitForURL("**/about/");
  const navigated = page.url().endsWith("/about/");
  report.menu = { dialogVisible, expanded, focusInside, focusStillInside, closed, focusReturned, navigated };
  for (const [k, v] of Object.entries(report.menu)) if (v !== true && v !== "true") fail(`mobile menu: ${k}=${v}`);
  await ctx.close();
  console.log("menu", JSON.stringify(report.menu));
}

/* 5. Keyboard: skip link is first focusable and works */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/work/message-hub/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  await page.keyboard.press("Enter");
  const atMain = await page.evaluate(() => location.hash === "#main");
  report.skipLink = { first, atMain };
  if (first !== "Skip to content" || !atMain) fail(`skip link: ${JSON.stringify(report.skipLink)}`);
  await ctx.close();
}

await browser.close();
await writeFile(`${OUT}/report.json`, JSON.stringify(report, null, 2));
console.log(`\n${report.failures.length} failures. Report: ${OUT}/report.json`);
process.exit(report.failures.length ? 1 : 0);
