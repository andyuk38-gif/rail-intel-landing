/**
 * Renders security-entra-microsoft-sign-in.png — Administration → Security Microsoft sign-in card.
 * Run: PLAYWRIGHT_BROWSERS_PATH="$HOME/Library/Caches/ms-playwright" node scripts/render-entra-admin-shot.mjs
 */
import { chromium } from "../../Rail-Vault/node_modules/playwright/index.mjs";
import { openSync, readSync, closeSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "images/screens/main-sys/security-entra-microsoft-sign-in.png");
const MANIFEST_PATH = join(ROOT, "images/screens/manifest.json");

const WIDTH = 640;
const HEIGHT = 420;

function pngSize(file) {
  const fd = openSync(file, "r");
  const header = Buffer.alloc(24);
  readSync(fd, header, 0, 24, 0);
  closeSync(fd);
  if (header.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Inter, sans-serif;
      background: #f1f5f9;
      padding: 20px;
      color: #0f172a;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      background: #fff;
      border-radius: 16px;
      border: 1px solid rgba(226, 232, 240, 0.9);
      box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
      overflow: hidden;
    }
    .head {
      padding: 14px 16px 12px;
      border-bottom: 1px solid #f1f5f9;
    }
    .head h2 {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: #0f172a;
    }
    .head p {
      margin: 4px 0 0;
      font-size: 12px;
      line-height: 1.45;
      color: #64748b;
      max-width: 580px;
    }
    .body {
      padding: 14px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .row {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    @media (min-width: 520px) {
      .row--inline { flex-direction: row; align-items: center; gap: 10px; }
      .row--inline .label { width: 96px; flex-shrink: 0; }
    }
    .label {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #94a3b8;
    }
    .select, .input {
      flex: 1;
      min-width: 0;
      padding: 7px 10px;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      font-size: 14px;
      color: #0f172a;
    }
    .input { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; }
    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .toggle-label {
      font-size: 12px;
      font-weight: 500;
      color: #1e293b;
    }
    .switch {
      position: relative;
      width: 40px;
      height: 24px;
      border-radius: 999px;
      background: #4f46e5;
      flex-shrink: 0;
    }
    .switch::after {
      content: "";
      position: absolute;
      top: 4px;
      left: 20px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 1px 2px rgba(0,0,0,0.15);
    }
    .hint {
      margin: 0;
      font-size: 11px;
      line-height: 1.45;
      color: #64748b;
    }
    .footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
      margin-top: 4px;
    }
    .btn-save {
      padding: 6px 12px;
      border-radius: 8px;
      border: 0;
      background: #0f172a;
      color: #fff;
      font-size: 12px;
      font-weight: 600;
      opacity: 0.4;
    }
    .saved {
      font-size: 12px;
      color: #94a3b8;
    }
  </style>
</head>
<body>
  <section class="card" role="img" aria-label="Microsoft sign-in settings in Administration Security">
    <header class="head">
      <h2>Microsoft sign-in</h2>
      <p>Turn this on for a company that uses Microsoft 365. Their staff sign in with a work account and are not asked for the Rail Intel authenticator afterwards. Email and password stay available for people who do not use Microsoft, and the person must already be a Rail Intel user.</p>
    </header>
    <div class="body">
      <div class="row row--inline">
        <span class="label">Company</span>
        <div class="select">Demo Rail (DEMO)</div>
      </div>
      <div class="toggle-row">
        <span class="toggle-label">Allow sign in with Microsoft</span>
        <div class="switch" aria-hidden="true"></div>
      </div>
      <div class="row row--inline">
        <span class="label">Tenant ID</span>
        <div class="input">a1b2c3d4-e5f6-7890-abcd-ef1234567890</div>
      </div>
      <p class="hint">Ask the customer for the Tenant ID on their Microsoft Entra overview page. It is their directory, not yours.</p>
      <div class="footer">
        <button type="button" class="btn-save" disabled>Save</button>
        <span class="saved">No unsaved changes.</span>
      </div>
    </div>
  </section>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.screenshot({ path: OUT });
await browser.close();

const size = pngSize(OUT);
const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
manifest["images/screens/main-sys/security-entra-microsoft-sign-in.png"] = size;
writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
console.log("rendered", OUT, size);