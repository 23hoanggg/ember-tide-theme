// Cài đặt & thử nghiệm Ember Tide V2 (whythohh.ember-tide-v2) trên VS Code, Antigravity, Cursor, Windsurf, VSCodium, Zed và Terminal.
// Độc lập hoàn toàn với V1 (whythohh.ember-tide-theme) — có thể chuyển qua lại V1 ↔ V2 trực tiếp.
//
// Cách dùng:
//   node v2/install.mjs            -> build + đóng gói dist/ember-tide-v2-<version>.vsix + cài cho IDE, Zed và Ptyxis
//   node v2/install.mjs ide        -> đóng gói .vsix và cài cho VS Code / Cursor / Windsurf / VSCodium
//   node v2/install.mjs vsix       -> chỉ đóng gói .vsix (để cài tay trong Antigravity IDE qua Install from VSIX...)
//   node v2/install.mjs zed        -> chỉ cài vào ~/.config/zed/themes/ember-tide-v2.json
//   node v2/install.mjs terminal   -> chỉ cài bảng màu Ptyxis (Linux)
import { execSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { homedir, platform } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const pkg = JSON.parse(readFileSync(join(HERE, "package.json"), "utf8"));

const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", shell: true, ...opts });
const has = (cli) => {
  try {
    execSync(`${cli} --version`, { stdio: "ignore", shell: true });
    return true;
  } catch {
    return false;
  }
};

const targets = process.argv.slice(2);
const want = (name) => targets.length === 0 || targets.includes(name);

const zedThemesDir = () =>
  platform() === "win32"
    ? join(process.env.APPDATA ?? join(homedir(), "AppData", "Roaming"), "Zed", "themes")
    : join(process.env.XDG_CONFIG_HOME ?? join(homedir(), ".config"), "zed", "themes");

const ptyxisDir = () =>
  join(process.env.XDG_DATA_HOME ?? join(homedir(), ".local", "share"), "org.gnome.Ptyxis", "palettes");

// Luôn build V2 mới nhất trước khi đóng gói & cài
run(`node "${join(HERE, "build.mjs")}"`, { cwd: ROOT });

// 1. Đóng gói trực tiếp từ v2/ (dùng v2/.vscodeignore sạch, không cảnh báo)
if (want("ide") || want("vsix")) {
  const distDir = join(ROOT, "dist");
  mkdirSync(distDir, { recursive: true });
  const vsix = join(distDir, `ember-tide-v2-${pkg.version}.vsix`);

  run(`npx --yes @vscode/vsce package --no-dependencies --out "${vsix}"`, { cwd: HERE });
  console.log(`✔ Đã đóng gói VSIX: ${vsix}`);

  if (want("ide")) {
    const ides = ["code", "code-insiders", "codium", "cursor", "windsurf"].filter(has);
    for (const cli of ides) {
      console.log(`→ Đang cài ${pkg.publisher}.${pkg.name} v${pkg.version} vào ${cli}...`);
      run(`${cli} --install-extension "${vsix}" --force`);
    }
    console.log(`ℹ Trong Antigravity IDE (hoặc IDE khác): Extensions → '...' → Install from VSIX... → chọn ${vsix}`);
    console.log(`✔ Chọn theme bằng Ctrl+K Ctrl+T → "Ember Tide V2" (hoặc Light / Graphite / Neon / No Italic).`);
  }
}

// 2. Zed — chép file riêng ember-tide-v2.json (không đè bản V1)
if (want("zed")) {
  const dir = zedThemesDir();
  mkdirSync(dir, { recursive: true });
  const dst = join(dir, "ember-tide-v2.json");
  copyFileSync(join(HERE, "zed", "themes", "ember-tide-v2.json"), dst);
  console.log(`✔ Đã cài theme Zed V2: ${dst}`);
}

// 3. Terminal (Ptyxis trên Linux)
if (want("terminal")) {
  if (platform() === "linux") {
    const dir = ptyxisDir();
    mkdirSync(dir, { recursive: true });
    const srcDir = join(HERE, "terminals", "ptyxis");
    const files = readdirSync(srcDir).filter((f) => f.endsWith(".palette"));
    for (const f of files) copyFileSync(join(srcDir, f), join(dir, f));
    console.log(`✔ Đã cài ${files.length} bảng màu Ptyxis V2 vào ${dir}`);
  }
}
