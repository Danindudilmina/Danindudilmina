// Renders Open Graph images (1200x630) with the site's own fonts and tokens.
// Requires Playwright with Chromium available: node scripts/og-images.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import path from "node:path";
import { readFileSync } from "node:fs";

const font = (f) => "data:font/woff2;base64," + readFileSync(path.resolve("app/fonts", f)).toString("base64");
const base = (body) => `<!doctype html><html><head><style>
@font-face{font-family:Geist;src:url(${font("Geist.woff2")});font-weight:100 900}
@font-face{font-family:GeistMono;src:url(${font("GeistMono.woff2")});font-weight:100 900}
@font-face{font-family:Serif;src:url(${font("InstrumentSerif-Italic.woff2")});font-style:italic}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f4f3ef;color:#111214;font-family:Geist;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.grid{position:absolute;inset:0;background-image:linear-gradient(90deg,#d6d5cf 1px,transparent 1px);background-size:176px 100%;background-position:72px 0;opacity:.6}
.mono{font-family:GeistMono;font-size:20px;letter-spacing:.04em;text-transform:uppercase;color:#5a5d63;position:relative}
h1{font-size:92px;line-height:.98;letter-spacing:-.04em;font-weight:500;position:relative}
em{font-family:Serif;font-weight:400;color:#0b6a93}
.row{display:flex;justify-content:space-between;position:relative;border-top:1px solid #111214;padding-top:22px}
.sq{width:18px;height:18px;background:#2bb3e8;display:inline-block;margin-right:14px;vertical-align:-2px}
</style></head><body><div class="grid"></div>${body}</body></html>`;

const pages = {
  default: base(`<p class="mono"><span class="sq"></span>Danindu Dilmina · UX Engineer &amp; Product Designer</p>
  <h1>I design the <em>structure</em><br/>that makes complex<br/>products usable.</h1>
  <div class="row"><span class="mono" style="color:#111214">Enterprise UX · IA · Design systems</span><span class="mono">Colombo, Sri Lanka</span></div>`),
  "know-the-room": base(`<p class="mono"><span class="sq"></span>Case study · Independent concept</p>
  <h1>Know the Room<br/><span style="font-size:52px;letter-spacing:-.03em;color:#3d3f44;display:block;margin-top:18px;line-height:1.1">Redesigning WhatsApp Status privacy<br/>around the people you <em>meant</em>.</span></h1>
  <div class="row"><span class="mono" style="color:#111214">Danindu Dilmina</span><span class="mono">Not affiliated with WhatsApp or Meta</span></div>`),
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [name, html] of Object.entries(pages)) {
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${name}.png` });
  console.log(`public/og/${name}.png`);
}
await browser.close();
