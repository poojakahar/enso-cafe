/**
 * Sync header logo → tab icons (sharp multi-size .ico + PNG).
 *   npm run sync-icons
 */
import { copyFileSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "public/brand/enso-logo-instagram.jpg");
const appDir = join(root, "src/app");
const masterPng = join(root, ".tmp-fav-master.png");

copyFileSync(src, join(appDir, "icon.jpg"));
copyFileSync(src, join(appDir, "apple-icon.jpg"));

execSync(`sips -s format png "${src}" --out "${masterPng}" >/dev/null`);
execSync(`sips -z 128 128 "${masterPng}" --out "${masterPng}" >/dev/null`);

const icoSizes = [16, 32, 48];
const icoBuffers = icoSizes.map((size) => {
  const path = join(root, `.tmp-fav-${size}.png`);
  copyFileSync(masterPng, path);
  execSync(`sips -z ${size} ${size} "${path}" >/dev/null`);
  const buf = readFileSync(path);
  unlinkSync(path);
  return buf;
});

const fav32Path = join(root, "public/favicon-32.png");
copyFileSync(masterPng, fav32Path);
execSync(`sips -z 32 32 "${fav32Path}" >/dev/null`);

const { default: toIco } = await import("to-ico");
const ico = await toIco(icoBuffers);

writeFileSync(join(appDir, "favicon.ico"), ico);
writeFileSync(join(root, "public/favicon.ico"), ico);

unlinkSync(masterPng);

console.log(
  "Synced favicon.ico (16/32/48), favicon-32.png, and app icons from enso-logo-instagram.jpg",
);