// Project cover generator.
// Renders art-directed covers from SVG/HTML compositions with Playwright, then
// encodes WebP/PNG with sharp. Three crops per project from one 1600×1000
// composition (safe zone y 90–910):
//   card  1600×1000 (8:5)   → public/images/projects/<name>-cover.webp
//   hero  1920×1080 (16:9)  → public/images/projects/<name>-hero.webp
//   og    1200×630  (1.91)  → public/og/<name>.png (with title band)
//
// Authenticity rules (docs/PROJECT_IMAGE_SOURCES.md):
// - No product interfaces, screenshots or device mockups are drawn.
// - Logos are the verified files in public/logos, never redrawn.
// - Motifs encode facts from the CV / Danindu's statements only.
// - Know the Room uses Danindu's own published cover artwork.
//
// Usage: node scripts/covers.mjs
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const OUT = "public/images/projects";
mkdirSync(OUT, { recursive: true });

const dataUri = (file) => {
  const ext = path.extname(file).slice(1);
  const mime = { svg: "image/svg+xml", png: "image/png", webp: "image/webp", woff2: "font/woff2" }[ext];
  return `data:${mime};base64,${readFileSync(file).toString("base64")}`;
};
const logo = {
  omobio: dataUri("public/logos/omobio.png"),
  aia: dataUri("public/logos/aia.svg"),
  hutch: dataUri("public/logos/hutch.png"),
  hemas: dataUri("public/logos/hemas.png"),
  airtel: dataUri("public/logos/airtel.png"),
};
// Official app icons from the public Google Play listings (see docs/PROJECT_IMAGE_SOURCES.md)
const appIcon = {
  aia: dataUri("public/logos/apps/aia-plus-sri-lanka.png"),
  hutchApp: dataUri("public/logos/apps/hutch-app.png"),
  sandi: dataUri("public/logos/apps/hutch-smart-sandi.png"),
  hemas: dataUri("public/logos/apps/hemas-health.png"),
  airtel: dataUri("public/logos/apps/my-airtel.png"),
};
const font = {
  sans: dataUri("app/fonts/Geist.woff2"),
  mono: dataUri("app/fonts/GeistMono.woff2"),
  serif: dataUri("app/fonts/InstrumentSerif-Italic.woff2"),
};

/* ---------------------------------------------------------------- helpers */
const mono = (x, y, t, fill = "#fff", size = 15, anchor = "start", op = 0.8) =>
  `<text x="${x}" y="${y}" fill="${fill}" fill-opacity="${op}" font-family="GeistMono" font-size="${size}" letter-spacing="2" text-anchor="${anchor}">${t}</text>`;
const dots = (color, op = 0.14, step = 40) =>
  `<pattern id="dots" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="${color}" fill-opacity="${op}"/></pattern><rect width="1600" height="1000" fill="url(#dots)"/>`;
const grid = (color, op = 0.1, step = 80) =>
  `<pattern id="grid" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><path d="M ${step} 0 L 0 0 0 ${step}" fill="none" stroke="${color}" stroke-opacity="${op}" stroke-width="1"/></pattern><rect width="1600" height="1000" fill="url(#grid)"/>`;
const svg = (inner) =>
  `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const img = (src, x, y, h, cls = "") =>
  `<image href="${src}" x="${x}" y="${y}" height="${h}" class="${cls}" preserveAspectRatio="xMinYMid meet"/>`;

/* ------------------------------------------------------------- the covers */
const covers = {
  "message-hub": {
    title: "Message Hub",
    kicker: "01 · Omobio · Enterprise telecommunications",
    bg: "#1d1f45",
    logos: [{ src: logo.omobio, white: true, h: 44 }],
    art: () => {
      const n = [
        [250, 560, "CARRIERS"],
        [560, 330, "ACCOUNTS"],
        [850, 610, "AGREEMENTS"],
        [1120, 360, "PRODUCTS"],
        [1360, 580, "SMPP / HTTP"],
      ];
      let mesh = "";
      for (let i = 0; i < n.length; i++)
        for (let j = i + 1; j < n.length; j++)
          mesh += `<line x1="${n[i][0]}" y1="${n[i][1]}" x2="${n[j][0]}" y2="${n[j][1]}" stroke="#fff" stroke-opacity="0.13" stroke-width="1.2"/>`;
      const flow = `M 130 640 C 200 600, 210 560, 250 560 S 470 330, 560 330 S 760 610, 850 610 S 1040 360, 1120 360 S 1290 580, 1360 580 S 1470 520, 1500 500`;
      return svg(`${dots("#fff", 0.12)}${mesh}
        <path d="${flow}" fill="none" stroke="#b9b8ff" stroke-width="3.5" stroke-linecap="round"/>
        ${n
          .map(
            ([x, y, l]) => `<circle cx="${x}" cy="${y}" r="58" fill="#1d1f45" stroke="#fff" stroke-opacity="0.85" stroke-width="1.6"/>
          <circle cx="${x}" cy="${y}" r="10" fill="#b9b8ff"/>${mono(x, y + 98, l, "#fff", 15, "middle", 0.7)}`,
          )
          .join("")}`);
    },
  },

  "aia-plus": {
    title: "AIA+ Sri Lanka customer experience",
    kicker: "05 · AIA · Insurance",
    bg: "#d41245",
    logos: [{ src: appIcon.aia, icon: true, h: 96 }, { src: logo.aia, white: true, h: 46 }],
    art: () => {
      let fan = "";
      for (let i = 0; i < 14; i++) {
        const y0 = 170 + i * 50;
        const goal = i < 7 ? 380 : 640;
        fan += `<path d="M 120 ${y0} C 420 ${y0}, 520 ${goal}, 900 ${goal}" fill="none" stroke="#fff" stroke-opacity="${0.16 + (i % 3) * 0.06}" stroke-width="1.4"/>`;
        fan += `<circle cx="120" cy="${y0}" r="4" fill="#fff" fill-opacity="0.6"/>`;
      }
      return svg(`${grid("#fff", 0.09)}${fan}
        <circle cx="940" cy="380" r="40" fill="#fff"/><circle cx="940" cy="640" r="40" fill="#fff"/>
        ${mono(940, 320, "CLAIMS", "#fff", 15, "middle", 0.85)}${mono(940, 720, "SERVICE REQUESTS", "#fff", 15, "middle", 0.85)}
        <path d="M 980 380 C 1150 380, 1180 500, 1330 500 M 980 640 C 1150 640, 1180 500, 1330 500" fill="none" stroke="#fff" stroke-width="3"/>
        <rect x="1330" y="250" width="16" height="500" fill="#fff"/>
        ${mono(1370, 262, "ADMIN", "#fff", 15, "start", 0.85)}`);
    },
  },

  "hutch-hopp": {
    slug: "hutch-hopp",
    title: "HOPP: Hutch reload & bill payment",
    kicker: "04 · Hutch · Digital payments",
    bg: "#f86838",
    logos: [{ src: logo.hutch, white: true, h: 40 }],
    art: () =>
      svg(`${dots("#fff", 0.2)}
        <path d="M 120 300 H 640 C 860 300, 900 500, 1120 500" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        <path d="M 120 700 H 640 C 860 700, 900 500, 1120 500" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="14" stroke-linecap="round"/>
        ${[260, 420, 580].map((x) => `<circle cx="${x}" cy="300" r="16" fill="#f86838" stroke="#fff" stroke-width="6"/><circle cx="${x}" cy="700" r="16" fill="#f86838" stroke="#fff" stroke-opacity="0.7" stroke-width="6"/>`).join("")}
        <circle cx="1210" cy="500" r="96" fill="#fff"/>
        ${mono(120, 262, "PAY A BILL", "#fff", 16, "start", 0.9)}${mono(120, 662, "RELOAD", "#fff", 16, "start", 0.9)}`),
  },

  "hemas-health": {
    title: "Hemas Health, Phase 2",
    kicker: "06 · Hemas · Healthcare",
    bg: "#006a80",
    logos: [{ src: appIcon.hemas, icon: true, h: 96 }, { src: logo.hemas, white: true, h: 56 }],
    art: () => {
      const lanes = [380, 640];
      const p2 = [880, 1060, 1240, 1420];
      return svg(`${grid("#fff", 0.08)}
        ${lanes.map((y) => `<line x1="140" y1="${y}" x2="780" y2="${y}" stroke="#fff" stroke-opacity="0.45" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>
          <line x1="820" y1="${y}" x2="1460" y2="${y}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join("")}
        ${p2.map((x) => `<line x1="${x}" y1="380" x2="${x}" y2="640" stroke="#fff" stroke-opacity="0.35" stroke-width="1.5"/>
          <circle cx="${x}" cy="380" r="18" fill="#f07820"/><circle cx="${x}" cy="640" r="18" fill="#f07820"/>`).join("")}
        <line x1="800" y1="250" x2="800" y2="770" stroke="#fff" stroke-opacity="0.5" stroke-width="1"/>
        ${mono(140, 340, "PATIENT APP", "#fff", 15, "start", 0.8)}${mono(140, 600, "ADMIN PORTAL", "#fff", 15, "start", 0.8)}
        ${mono(140, 230, "PHASE 1 · LIVE", "#fff", 14, "start", 0.55)}${mono(820, 230, "PHASE 2 · 100+ SCREENS", "#fff", 14, "start", 0.9)}`);
    },
  },

  "enterprise-design-system": {
    slug: "multi-brand-design-system",
    title: "One design system, six admin portals",
    kicker: "02 · Omobio · On hold",
    bg: "#f4f3ef",
    logos: [],
    tag: { text: "INITIATIVE ON HOLD", dark: true },
    art: () => {
      const brands = [
        { c: "#f86838", l: logo.hutch, h: 26 },
        { c: "#d41245", l: logo.aia, h: 34 },
        { c: "#006a80", l: logo.hemas, h: 44 },
        { c: "#e81820", l: logo.airtel, h: 30 },
        { c: "#5f6268", t: "SOR" },
        { c: "#303060", l: logo.omobio, h: 26 },
      ];
      const w = 168, gap = 30, x0 = (1600 - (6 * w + 5 * gap)) / 2;
      const cols = brands
        .map((b, i) => {
          const x = x0 + i * (w + gap);
          return `<rect x="${x}" y="230" width="${w}" height="400" fill="${b.c}"/>
            <rect x="${x}" y="230" width="${w}" height="400" fill="url(#hatch)"/>
            ${b.l ? `<image href="${b.l}" x="${x + 18}" y="${270}" width="${w - 36}" height="${b.h}" preserveAspectRatio="xMinYMid meet" filter="url(#white)"/>` : `<text x="${x + 18}" y="300" fill="#fff" font-family="GeistMono" font-size="24" letter-spacing="3">${b.t}</text>`}
            <line x1="${x + w / 2}" y1="630" x2="${x + w / 2}" y2="700" stroke="#111214" stroke-width="1.5" stroke-dasharray="3 5"/>
            <circle cx="${x + w / 2}" cy="630" r="6" fill="#f4f3ef" stroke="#111214" stroke-width="1.5"/>`;
        })
        .join("");
      return svg(`<defs><filter id="white"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>
        <pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" stroke="#fff" stroke-opacity="0.12" stroke-width="5"/></pattern></defs>
        ${grid("#111214", 0.06)}${cols}
        <rect x="${x0}" y="700" width="${6 * w + 5 * gap}" height="78" fill="#111214"/>
        ${mono(x0 + 24, 747, "SHARED FOUNDATION · COMPONENTS · PATTERNS · TOKENS", "#2bb3e8", 15, "start", 1)}`);
    },
  },

  "hutch-app": {
    title: "Hutch App: change requests & a Super App proposal",
    kicker: "07 · Hutch · Airtel · Self-care",
    bg: "#fbefe9",
    logos: [
      { src: appIcon.hutchApp, icon: true, h: 96 },
      { src: appIcon.airtel, icon: true, h: 96 },
    ],
    art: () => {
      const scattered = [
        [140, 260, 210, 70, -4], [390, 230, 150, 70, 3], [180, 380, 120, 70, 2], [330, 360, 240, 70, -2],
        [130, 520, 260, 70, 1], [430, 500, 150, 70, -5], [230, 640, 190, 70, 4],
      ];
      return svg(`${dots("#f86838", 0.25)}
        ${scattered.map(([x, y, w, h, r]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#f86838" stroke-width="2.5" transform="rotate(${r} ${x + w / 2} ${y + h / 2})"/>`).join("")}
        <path d="M 700 480 H 860" stroke="#111214" stroke-width="2"/><path d="M 846 466 L 862 480 L 846 494" fill="none" stroke="#111214" stroke-width="2"/>
        ${[0, 1, 2].flatMap((c) => [0, 1].map((r) => `<rect x="${940 + c * 170}" y="${250 + r * 150}" width="150" height="130" fill="none" stroke="#f86838" stroke-width="2.5"/>`)).join("")}
        <rect x="940" y="560" width="490" height="90" fill="#f86838"/>
        ${mono(940, 700, "PROPOSED STRUCTURE", "#111214", 14, "start", 0.7)}${mono(140, 760, "CHANGE REQUESTS", "#111214", 14, "start", 0.7)}`);
    },
  },

  "hutch-sales-analytics": {
    title: "Hutch Sales Analytics Dashboard",
    kicker: "08 · Hutch · Sales analytics",
    bg: "#16171a",
    logos: [{ src: logo.hutch, white: true, h: 36 }],
    art: () => {
      let detail = "";
      for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++)
        detail += `<rect x="${170 + c * 92}" y="${640 + r * 46}" width="80" height="34" fill="none" stroke="#fff" stroke-opacity="${0.18 + ((r + c) % 4) * 0.04}"/>`;
      return svg(`${grid("#fff", 0.05)}
        <rect x="170" y="180" width="560" height="200" fill="#f86838"/>
        ${[0, 1, 2].map((i) => `<rect x="${770 + i * 222}" y="180" width="200" height="200" fill="none" stroke="#f86838" stroke-width="2.5"/>`).join("")}
        ${[0, 1, 2, 3].map((i) => `<rect x="${170 + i * 322}" y="420" width="300" height="180" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/>`).join("")}
        ${detail}
        ${mono(170, 160, "GLANCE", "#fff", 14, "start", 0.7)}${mono(770, 160, "EXPLORE", "#fff", 14, "start", 0.5)}${mono(170, 625, "DETAIL", "#fff", 14, "start", 0.4)}`);
    },
  },

  "karadana-dashboard": {
    title: "Karadana Tea Factory dashboard",
    kicker: "08 · Karadana · Tea manufacturing",
    bg: "#173226",
    logos: [],
    art: () => {
      let contours = "";
      for (let i = 0; i < 22; i++) {
        const y = 140 + i * 34;
        const a = 60 + (i % 5) * 12;
        contours += `<path d="M -20 ${y} C 300 ${y - a}, 520 ${y + a}, 820 ${y} S 1350 ${y - a * 0.8}, 1620 ${y + 10}" fill="none" stroke="${i === 9 || i === 10 ? "#d7b45a" : "#cfe3d4"}" stroke-opacity="${i === 9 || i === 10 ? 0.95 : 0.16 + (i % 3) * 0.05}" stroke-width="${i === 9 || i === 10 ? 3 : 1.3}"/>`;
      }
      return svg(`<rect width="1600" height="1000" fill="#173226"/>${contours}
        <circle cx="820" cy="${140 + 9.5 * 34}" r="14" fill="#d7b45a"/>
        <rect x="850" y="${140 + 9.5 * 34 - 128}" width="330" height="40" fill="#173226"/>${mono(862, 140 + 9.5 * 34 - 102, "THE DATA THAT MATTERS FIRST", "#d7b45a", 15, "start", 1)}`);
    },
  },

  dashboards: {
    title: "Data-dense dashboards",
    kicker: "08 · Hutch · Karadana",
    bg: "#16171a",
    logos: [{ src: logo.hutch, white: true, h: 32 }],
    art: () =>
      `<div style="display:flex;width:100%;height:100%"><div style="width:50%;height:100%">${covers["hutch-sales-analytics"].art()}</div><div style="width:50%;height:100%;border-left:2px solid #f4f3ef">${covers["karadana-dashboard"].art()}</div></div>`,
  },

  "know-the-room": {
    title: "Know the Room",
    kicker: "03 · Independent concept · Not affiliated with WhatsApp",
    bg: "#f1f1ec",
    logos: [],
    photo: { src: dataUri("assets-src/know-the-room/ktr-cover.webp"), fit: "contain" },
    art: () => "",
  },

  "hutch-smart-sandi": {
    title: "HUTCH SMART SANDI",
    kicker: "09 · Hutch · Supporting work",
    bg: "#e8581e",
    logos: [{ src: appIcon.sandi, icon: true, h: 110 }],
    tag: { text: "CONTRIBUTION TO BE CONFIRMED", dark: false },
    art: () => {
      const hub = [1000, 500];
      const shops = [[620, 260], [760, 200], [1260, 240], [1380, 420], [1340, 700], [1140, 800], [820, 790], [600, 640], [540, 450], [1180, 520], [880, 360]];
      return svg(`${dots("#fff", 0.18)}
        ${shops.map(([x, y]) => `<line x1="${hub[0]}" y1="${hub[1]}" x2="${x}" y2="${y}" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/><rect x="${x - 16}" y="${y - 16}" width="32" height="32" fill="none" stroke="#fff" stroke-width="2.5"/>`).join("")}
        <circle cx="${hub[0]}" cy="${hub[1]}" r="46" fill="#fff"/>`);
    },
  },

  reconnect: {
    title: "Reconnect",
    kicker: "09 · Independent · In progress",
    bg: "#111214",
    logos: [],
    tag: { text: "IN PROGRESS", dark: false },
    art: () => {
      const cx = 800, cy = 500;
      const rings = [
        { r: 150, n: 18, label: "URBAN", s: 5 },
        { r: 290, n: 11, label: "REGIONAL", s: 6 },
        { r: 430, n: 6, label: "RURAL", s: 7 },
      ];
      let out = "";
      rings.forEach((ring, k) => {
        out += `<circle cx="${cx}" cy="${cy}" r="${ring.r}" fill="none" stroke="#fff" stroke-opacity="0.08"/>`;
        for (let i = 0; i < ring.n; i++) {
          const a = (i / ring.n) * Math.PI * 2 + k * 0.4;
          const x = cx + Math.cos(a) * ring.r * 1.55, y = cy + Math.sin(a) * ring.r * 0.9;
          out += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#2bb3e8" stroke-opacity="${0.5 - k * 0.13}" stroke-width="1.2"/>
            <circle cx="${x}" cy="${y}" r="${ring.s}" fill="#f4f3ef"/>`;
        }
      });
      const legend = rings
        .map((ring, k) => `<circle cx="${1130 + k * 150}" cy="868" r="${ring.s}" fill="#f4f3ef"/>${mono(1146 + k * 150, 873, ring.label, "#9a9da3", 14, "start", 0.9)}`)
        .join("");
      return svg(`${dots("#fff", 0.07)}${out}<circle cx="${cx}" cy="${cy}" r="34" fill="#2bb3e8"/>${legend}`);
    },
  },

  buildora: {
    title: "Buildora",
    kicker: "10 · Independent · Early stage",
    bg: "#ebe4d8",
    logos: [],
    tag: { text: "EARLY STAGE", dark: true },
    art: () => {
      let bricks = "";
      for (let r = 0; r < 8; r++)
        for (let c = 0; c < 5; c++) {
          const off = r % 2 ? 55 : 0;
          bricks += `<rect x="${170 + off + c * 112}" y="${250 + r * 56}" width="104" height="48" fill="#b4533c" fill-opacity="${0.78 + ((r * 3 + c) % 4) * 0.06}"/>`;
        }
      let planks = "";
      for (let i = 0; i < 6; i++) planks += `<rect x="900" y="${250 + i * 50}" width="520" height="40" fill="#c49560" fill-opacity="${0.75 + (i % 3) * 0.1}"/>`;
      return svg(`${grid("#111214", 0.06)}
        <rect x="160" y="250" width="0" height="0"/>${bricks}
        ${planks}
        <rect x="900" y="570" width="520" height="130" fill="#9b9a96"/>
        ${[0, 1, 2, 3, 4].map((i) => `<line x1="900" y1="${740 + i * 12}" x2="1420" y2="${740 + i * 12}" stroke="#4b5560" stroke-width="5"/>`).join("")}
        ${mono(170, 230, "BRICK", "#111214", 14, "start", 0.6)}${mono(900, 230, "TIMBER", "#111214", 14, "start", 0.6)}${mono(900, 560, "CEMENT", "#111214", 14, "start", 0.6)}${mono(900, 820, "STEEL", "#111214", 14, "start", 0.6)}`);
    },
  },
};

/* ----------------------------------------------------------- page builder */
function page(c, w, h, mode) {
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  };
  const dark = lum(c.bg) < 0.6;
  const pad = Math.round(w * 0.045);
  const band = mode === "og";
  const artH = band ? h - 150 : h;
  return `<!doctype html><html><head><style>
  @font-face{font-family:Geist;src:url(${font.sans});font-weight:100 900}
  @font-face{font-family:GeistMono;src:url(${font.mono});font-weight:100 900}
  @font-face{font-family:Serif;src:url(${font.serif});font-style:italic}
  *{margin:0;box-sizing:border-box}
  body{width:${w}px;height:${h}px;overflow:hidden;background:${c.bg};position:relative;font-family:Geist}
  .art{position:absolute;left:0;top:0;width:${w}px;height:${artH}px;overflow:hidden}
  .art svg{width:100%;height:100%;display:block}
  .photo{position:absolute;inset:0;width:100%;height:100%;object-fit:${c.photo?.fit || "cover"};padding:${c.photo?.fit === "contain" ? Math.round(h * 0.06) + "px" : 0}}
  .logos{position:absolute;left:${pad}px;bottom:${(band ? 150 : 0) + pad}px;display:flex;align-items:center;gap:${pad * 0.6}px}
  .logos img.white{filter:brightness(0) invert(1)}
  .logos img.icon{border-radius:22%;box-shadow:0 0 0 ${Math.max(2, Math.round(w / 600))}px rgba(255,255,255,.9),0 10px 30px rgba(0,0,0,.18)}
  .tag{position:absolute;right:${pad}px;top:${pad}px;font-family:GeistMono;font-size:${Math.round(w / 95)}px;letter-spacing:.12em;padding:.6em .9em;border:1.5px solid ${c.tag?.dark ? "#111214" : "#f4f3ef"};color:${c.tag?.dark ? "#111214" : "#f4f3ef"}}
  .band{position:absolute;left:0;right:0;bottom:0;height:150px;background:#f4f3ef;padding:28px ${pad}px;display:flex;flex-direction:column;justify-content:center;border-top:1px solid #111214}
  .band p{font-family:GeistMono;font-size:17px;letter-spacing:.06em;text-transform:uppercase;color:#5a5d63}
  .band h1{font-size:46px;font-weight:500;letter-spacing:-.035em;color:#111214;margin-top:8px;line-height:1}
  </style></head><body>
  <div class="art">${c.photo ? `<img class="photo" src="${c.photo.src}"/>` : c.art()}</div>
  ${c.logos.length ? `<div class="logos">${c.logos.map((l) => `<img src="${l.src}" class="${l.white ? "white" : ""} ${l.icon ? "icon" : ""}" style="height:${Math.round((l.h * w) / 1600)}px"/>`).join("")}</div>` : ""}
  ${c.tag ? `<div class="tag">${c.tag.text}</div>` : ""}
  ${band ? `<div class="band"><p>${c.kicker} · Danindu Dilmina</p><h1>${c.title}</h1></div>` : ""}
  </body></html>`;
}

/* -------------------------------------------------------------- render it */
const browser = await chromium.launch();
const pageObj = await browser.newPage();
const only = process.argv.slice(2);
for (const [name, c] of Object.entries(covers)) {
  if (only.length && !only.includes(name)) continue;
  for (const [mode, w, h] of [
    ["cover", 1600, 1000],
    ["hero", 1920, 1080],
    ["og", 1200, 630],
  ]) {
    await pageObj.setViewportSize({ width: w, height: h });
    await pageObj.setContent(page(c, w, h, mode), { waitUntil: "load" });
    await pageObj.evaluate(() => document.fonts.ready);
    const png = await pageObj.screenshot({ type: "png" });
    if (mode === "og") await sharp(png).png({ compressionLevel: 9 }).toFile(`public/og/${name}.png`);
    else {
      await sharp(png).webp({ quality: 86 }).toFile(`${OUT}/${name}-${mode}.webp`);
      await sharp(png).resize({ width: w / 2 }).webp({ quality: 84 }).toFile(`${OUT}/${name}-${mode}-${w / 2}.webp`);
    }
  }
  console.log("rendered", name);
}
await browser.close();
