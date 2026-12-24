import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { Resvg } from "@resvg/resvg-js";

const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || "https://varun-singh-portfolio.vercel.app").replace(/\/$/, "");
const siteHost = siteUrl.replace(/^https?:\/\//, "");

const publicDir = path.resolve(process.cwd(), "public");
fs.mkdirSync(publicDir, { recursive: true });

/**
 * resvg reads TTF and OTF but silently skips WOFF, which leaves the images without text.
 * A WOFF file is an sfnt with zlib-compressed tables, so unpack it into a temporary TTF.
 */
function woffToTtf(woffPath) {
  const woff = fs.readFileSync(woffPath);
  const numTables = woff.readUInt16BE(12);
  const headerSize = 12 + numTables * 16;
  const header = Buffer.alloc(headerSize);
  const power = Math.floor(Math.log2(numTables));
  woff.copy(header, 0, 4, 8);
  header.writeUInt16BE(numTables, 4);
  header.writeUInt16BE(2 ** power * 16, 6);
  header.writeUInt16BE(power, 8);
  header.writeUInt16BE((numTables - 2 ** power) * 16, 10);

  const tables = [];
  let offset = headerSize;
  for (let i = 0; i < numTables; i++) {
    const entry = 44 + i * 20;
    const start = woff.readUInt32BE(entry + 4);
    const packedLength = woff.readUInt32BE(entry + 8);
    const length = woff.readUInt32BE(entry + 12);
    const packed = woff.subarray(start, start + packedLength);
    const table = packedLength < length ? zlib.inflateSync(packed) : packed;
    const record = 12 + i * 16;
    woff.copy(header, record, entry, entry + 4);
    woff.copy(header, record + 4, entry + 16, entry + 20);
    header.writeUInt32BE(offset, record + 8);
    header.writeUInt32BE(length, record + 12);
    const padding = Buffer.alloc((4 - (length % 4)) % 4);
    tables.push(table, padding);
    offset += length + padding.length;
  }

  const ttfPath = path.join(fontDir, `${path.basename(woffPath, ".woff")}.ttf`);
  fs.writeFileSync(ttfPath, Buffer.concat([header, ...tables]));
  return ttfPath;
}

const fontDir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-fonts-"));
const fontFiles = [
  "onest/files/onest-latin-400-normal.woff",
  "unbounded/files/unbounded-latin-500-normal.woff",
  "unbounded/files/unbounded-latin-700-normal.woff",
  "geist-mono/files/geist-mono-latin-400-normal.woff",
].map((file) => woffToTtf(path.resolve(process.cwd(), "node_modules/@fontsource", file)));

const fontConfig = {
  fontFiles,
  loadSystemFonts: false,
  defaultFontFamily: "Onest",
};

// 1. Generate 1200x630 Open Graph Image
const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0B1220" />
  <rect x="48" y="48" width="1104" height="534" rx="20" fill="#111A2E" stroke="#2A3A57" stroke-width="2" />

  <!-- Top bar -->
  <circle cx="96" cy="100" r="6" fill="#A78BFA" />
  <text x="116" y="106" fill="#8FA3BF" font-family="Geist Mono" font-size="18" font-weight="400">
    ${siteHost}
  </text>
  <text x="1104" y="106" text-anchor="end" fill="#8FA3BF" font-family="Geist Mono" font-size="18" font-weight="400">
    Hyderabad, AI Engineer and FDE
  </text>

  <!-- Main Heading -->
  <text x="96" y="218" fill="#E6EDF7" font-family="Unbounded" font-size="64" font-weight="700" letter-spacing="-1.5">
    Varun Singh
  </text>
  <text x="96" y="282" fill="#C9D6E8" font-family="Unbounded" font-size="30" font-weight="500" letter-spacing="-0.5">
    AI engineer and full-stack developer
  </text>
  <text x="96" y="334" fill="#8FA3BF" font-family="Onest" font-size="24" font-weight="400">
    RAG, MCP and tool-using agents. Python, TypeScript, React.
  </text>

  <!-- Featured Projects Strip -->
  <rect x="96" y="400" width="490" height="128" rx="14" fill="#0F1729" stroke="#2A3A57" stroke-width="1.5" />
  <text x="124" y="446" fill="#E6EDF7" font-family="Unbounded" font-size="21" font-weight="700">
    RAG Workbench
  </text>
  <text x="124" y="484" fill="#8FA3BF" font-family="Geist Mono" font-size="16" font-weight="400">
    Hybrid retrieval, reranking, 100% Recall@5
  </text>

  <rect x="614" y="400" width="490" height="128" rx="14" fill="#0F1729" stroke="#2A3A57" stroke-width="1.5" />
  <text x="642" y="446" fill="#E6EDF7" font-family="Unbounded" font-size="21" font-weight="700">
    SDLC Agent Orchestrator
  </text>
  <text x="642" y="484" fill="#8FA3BF" font-family="Geist Mono" font-size="16" font-weight="400">
    Four agents, own MCP server, human approval
  </text>
</svg>
`;

const ogResvg = new Resvg(ogSvg, { font: fontConfig });
fs.writeFileSync(path.join(publicDir, "og-image.png"), ogResvg.render().asPng());

// 2. Generate Favicon SVG & PNGs
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect x="4" y="4" width="172" height="172" rx="36" fill="#0B1220" stroke="#2A3A57" stroke-width="6" />
  <text x="90" y="114" text-anchor="middle" fill="#E6EDF7" font-family="Unbounded, Arial, sans-serif" font-size="62" font-weight="700" letter-spacing="-3">VS</text>
</svg>
`;

fs.writeFileSync(path.join(publicDir, "favicon.svg"), faviconSvg, "utf-8");

const appleResvg = new Resvg(faviconSvg, {
  font: fontConfig,
  fitTo: { mode: "width", value: 180 },
});
fs.writeFileSync(path.join(publicDir, "apple-touch-icon.png"), appleResvg.render().asPng());

const fav32Resvg = new Resvg(faviconSvg, {
  font: fontConfig,
  fitTo: { mode: "width", value: 32 },
});
fs.writeFileSync(path.join(publicDir, "favicon-32x32.png"), fav32Resvg.render().asPng());

fs.rmSync(fontDir, { recursive: true, force: true });

// 3. Generate robots.txt and sitemap.xml from SITE_URL
fs.writeFileSync(
  path.join(publicDir, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  "utf-8"
);

fs.writeFileSync(
  path.join(publicDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
  "utf-8"
);

console.log(`Generated assets for ${siteUrl}: og-image.png, favicons, robots.txt, sitemap.xml`);
