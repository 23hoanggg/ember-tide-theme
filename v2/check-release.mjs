// Kiểm tra trước khi phát hành Ember Tide V2 (extension độc lập whythohh.ember-tide-v2).
// Dùng: node v2/check-release.mjs  (hoặc `npm run check` trong thư mục v2/)
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const p = (...parts) => join(HERE, ...parts);
const errors = [];

const pkg = JSON.parse(readFileSync(p("package.json"), "utf8"));
const zedToml = readFileSync(p("zed", "extension.toml"), "utf8");

if (pkg.private) errors.push("v2/package.json vẫn còn private: true — không thể publish lên Marketplace/Open VSX");
if (pkg.publisher !== "whythohh") errors.push(`v2/package.json publisher phải là "whythohh" (hiện tại: ${pkg.publisher})`);

for (const [file, text] of [["v2/package.json", JSON.stringify(pkg)], ["v2/zed/extension.toml", zedToml]]) {
  for (const ph of ["PUBLISHER_ID", "GITHUB_USER"]) {
    if (text.includes(ph)) errors.push(`${file}: còn placeholder ${ph}`);
  }
}

const zedVersion = zedToml.match(/^version\s*=\s*"([^"]+)"/m)?.[1];
if (zedVersion !== pkg.version) {
  errors.push(`Phiên bản lệch: v2/package.json (${pkg.version}) ≠ v2/zed/extension.toml (${zedVersion})`);
}

const zedId = zedToml.match(/^id\s*=\s*"([^"]+)"/m)?.[1];
if (!zedId?.endsWith("-theme")) errors.push(`Zed extension id phải kết thúc bằng "-theme" (hiện tại: ${zedId})`);

const changelog = readFileSync(p("CHANGELOG.md"), "utf8");
if (!changelog.includes(`## ${pkg.version}`)) errors.push(`v2/CHANGELOG.md chưa có mục ## ${pkg.version}`);

const requiredFiles = [
  pkg.icon,
  "LICENSE",
  "README.md",
  "CHANGELOG.md",
  ".vscodeignore",
  "zed/extension.toml",
  "zed/LICENSE",
  "zed/themes/ember-tide-v2.json",
  "extras/zed-semantic-token-rules.json",
  "images/preview-themes.png",
  "images/preview-typescript.png",
  "images/preview-tsx.png",
  "images/preview-python.png",
  "themes/markdown-preview.css",
  ...pkg.contributes.themes.map((t) => t.path.replace(/^\.\//, "")),
];
for (const f of requiredFiles) {
  if (!existsSync(p(f))) errors.push(`Thiếu file v2/${f}`);
}

// Kiểm tra thư mục v2/zed chỉ chứa đúng file Zed cần (quy định của zed-industries/extensions)
const zedTop = readdirSync(p("zed")).sort();
const expectedZedTop = ["LICENSE", "extension.toml", "themes"];
if (JSON.stringify(zedTop) !== JSON.stringify(expectedZedTop)) {
  errors.push(`v2/zed/ chỉ được chứa ${expectedZedTop.join(", ")} (hiện có: ${zedTop.join(", ")})`);
}

try {
  const zed = JSON.parse(readFileSync(p("zed", "themes", "ember-tide-v2.json"), "utf8"));
  if (zed.themes?.length !== 8) errors.push(`v2/zed/themes/ember-tide-v2.json cần đúng 8 theme (hiện có: ${zed.themes?.length})`);
  for (const t of pkg.contributes.themes) {
    const j = JSON.parse(readFileSync(p(t.path), "utf8"));
    if (j.tokenColors.some((r) => /bold/.test(r.settings?.fontStyle || ""))) {
      errors.push(`${t.path}: chứa fontStyle bold (vi phạm quy tắc không in đậm)`);
    }
  }
} catch (e) {
  errors.push("Theme JSON lỗi: " + e.message);
}

if (errors.length) {
  console.error("✘ Ember Tide V2 chưa sẵn sàng phát hành:\n  - " + errors.join("\n  - "));
  process.exit(1);
}
console.log(`✔ Ember Tide V2 (${pkg.publisher}.${pkg.name} v${pkg.version}) sẵn sàng phát hành (VS Code Marketplace, Open VSX & Zed)!`);
