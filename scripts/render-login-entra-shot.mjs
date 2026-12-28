/**
 * Renders login-screen-entra-sso.png — Rail Intel sign-in when Entra SSO is enabled.
 * Run: node scripts/render-login-entra-shot.mjs
 */
import { chromium } from "../../Rail-Vault/node_modules/playwright/index.mjs";
import { openSync, readSync, closeSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "images/screens/main-sys/login-screen-entra-sso.png");
const MANIFEST_PATH = join(ROOT, "images/screens/manifest.json");
const ICON = join(ROOT, "images/rail-intel-icon.png");
const BG = join(ROOT, "images/gbr-bg.png");
const POSTER = join(ROOT, "video/login-poster.jpg");

const WIDTH = 560;
const HEIGHT = 911;

function pngSize(file) {
  const fd = openSync(file, "r");
  const header = Buffer.alloc(24);
  readSync(fd, header, 0, 24, 0);
  closeSync(fd);
  if (header.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

function toDataUrl(file, mime) {
  return `data:${mime};base64,${readFileSync(file).toString("base64")}`;
}

const iconData = toDataUrl(ICON, "image/png");
const bgData = toDataUrl(BG, "image/png");
let posterData = "";
try {
  posterData = toDataUrl(POSTER, "image/jpeg");
} catch {
  posterData = "";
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
      overflow: hidden;
      font-family: "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
      background: #0c1424;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .scene {
      position: relative;
      width: 100%;
      height: 100%;
      ${posterData ? `background: #0c1424 url('${posterData}') center / cover no-repeat;` : "background: #0c1424;"}
    }
    .scene::after {
      content: "";
      position: absolute;
      inset: 0;
      background: rgba(0,0,0,0.42);
    }
    .card {
      position: relative;
      z-index: 1;
      width: min(100%, 416px);
      margin: 24px auto;
      border-radius: 24px;
      border: 2px solid rgba(255,255,255,0.65);
      background: rgba(255,255,255,0.08);
      box-shadow: 0 28px 72px rgba(2,6,23,0.48), inset 0 1px 0 rgba(255,255,255,0.62);
      overflow: hidden;
    }
    .brand {
      position: relative;
      text-align: center;
      color: #fff;
      padding: 22px 18px 20px;
      border-bottom: 1px solid rgba(255,255,255,0.25);
      min-height: 196px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .brand::before {
      content: "";
      position: absolute;
      inset: 0;
      background: url('${bgData}') center / cover no-repeat;
      opacity: 0.35;
    }
    .brand > * { position: relative; z-index: 1; }
    .logo {
      width: 68px;
      height: 68px;
      object-fit: contain;
      margin-bottom: 10px;
    }
    .brand-title {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .brand-tag {
      margin: 6px 0 0;
      font-size: 13px;
      color: rgba(255,255,255,0.85);
      max-width: 16rem;
      line-height: 1.45;
    }
    .form {
      padding: 18px 18px 20px;
      background: rgba(255,255,255,0.06);
    }
    .label {
      display: block;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #fff;
      margin: 0 0 8px;
    }
  .input {
      width: 100%;
      min-height: 44px;
      padding: 10px 14px;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      font-size: 15px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 14px;
    }
    .ms-btn {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.55);
      background: rgba(255,255,255,0.1);
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.5);
    }
    .ms-logo {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: #fff;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .ms-btn span.flex { flex: 1; text-align: left; }
    .divider {
      height: 1px;
      background: rgba(255,255,255,0.4);
      margin: 14px 0;
    }
    .alt-btn {
      width: 100%;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.55);
      background: rgba(255,255,255,0.1);
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.5);
    }
    .foot {
      margin-top: 14px;
      text-align: center;
      font-size: 11px;
      color: rgba(255,255,255,0.72);
      line-height: 1.4;
    }
  </style>
</head>
<body>
  <div class="scene">
    <div class="card">
      <div class="brand">
        <img class="logo" src="${iconData}" alt="" />
        <p class="brand-title">Rail Intel</p>
        <p class="brand-tag">Secure Competency Management</p>
      </div>
      <div class="form">
        <label class="label">Company Code</label>
        <div class="input">DEMO</div>
        <label class="label">Single Sign On (SSO)</label>
        <div class="ms-btn" role="img" aria-label="Sign in with Microsoft">
          <span class="ms-logo" aria-hidden="true">
            <svg viewBox="0 0 21 21" width="16" height="16">
              <rect fill="#f25022" x="1" y="1" width="9" height="9" />
              <rect fill="#7fba00" x="11" y="1" width="9" height="9" />
              <rect fill="#00a4ef" x="1" y="11" width="9" height="9" />
              <rect fill="#ffb900" x="11" y="11" width="9" height="9" />
            </svg>
          </span>
          <span class="flex">Sign in with Microsoft</span>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
            <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
        <div class="divider" aria-hidden="true"></div>
        <div class="alt-btn">Use email and password instead</div>
        <p class="foot">Authorised Personnel Only. All access is logged.</p>
      </div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });
await page.setContent(html, { waitUntil: "networkidle" });
await page.screenshot({ path: OUT });
await browser.close();

const size = pngSize(OUT);
const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
manifest["images/screens/main-sys/login-screen-entra-sso.png"] = size;
writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
console.log("rendered", OUT, size);