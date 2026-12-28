// Sinh bộ ảnh preview cho README / Marketplace của Ember Tide V2:
//   v2/images/preview-themes.png (ghép 2x2 bốn bản V2), preview-typescript.png, preview-tsx.png, preview-python.png
// Dùng: node v2/previews.mjs
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { baseVariants, dark as darkV2 } from "./palette.mjs";
import { vscodeThemeV2 } from "./build.mjs";
import { tokenize } from "../tools/tokenize.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const IMG = join(HERE, "images");
mkdirSync(IMG, { recursive: true });

const winPy = join(HERE, "render-window.py");
const renderWin = async (P, sample, from, to, active, tabs, crumbs, outPath, minWidth = 900) => {
  const tokens = (await tokenize(vscodeThemeV2(P), join(ROOT, "tools", "samples", sample))).slice(from, to);
  const spec = join(tmpdir(), `ember-v2-win-${Math.random().toString(36).slice(2)}.json`);
  writeFileSync(spec, JSON.stringify({ title: P.name, ui: P.ui, tokens, tabs, crumbs, active, minWidth }));
  execFileSync("python3", [winPy, spec, outPath]);
  rmSync(spec);
};

// 1. Ba ảnh ngôn ngữ chính (Dark V2)
await renderWin(darkV2, "pdf.service.ts", 10, 32, 9, ["pdf.service.ts", "pdf.module.ts", "app.module.ts"], ["src", "pdf", "pdf.service.ts", "PdfService", "create"], join(IMG, "preview-typescript.png"));
console.log("✔ v2/images/preview-typescript.png");

await renderWin(darkV2, "UploadForm.tsx", 0, 25, 12, ["UploadForm.tsx", "pdf.service.ts"], ["src", "components", "UploadForm.tsx", "UploadForm"], join(IMG, "preview-tsx.png"));
console.log("✔ v2/images/preview-tsx.png");

await renderWin(darkV2, "pipeline.py", 0, 22, 15, ["pipeline.py", "settings.toml"], ["tools", "pipeline.py", "parse"], join(IMG, "preview-python.png"));
console.log("✔ v2/images/preview-python.png");

// 2. Ảnh hero ghép 2x2 bốn biến thể V2 (Dark, Light, Graphite, Neon)
const tiles = [];
for (const P of baseVariants) {
  const tile = join(tmpdir(), `ember-v2-tile-${P.id}.png`);
  await renderWin(P, "pdf.service.ts", 17, 39, 3, ["pdf.service.ts"], ["src", "pdf", "pdf.service.ts"], tile, 900);
  tiles.push(tile);
}

execFileSync("python3", [
  "-c",
  `import sys
from PIL import Image
imgs = [Image.open(p) for p in sys.argv[1:5]]
w = max(i.width for i in imgs); h = max(i.height for i in imgs); gap = 16
grid = Image.new("RGB", (w * 2 + gap * 3, h * 2 + gap * 3), "#0E1117")
for idx, im in enumerate(imgs):
    r, c = divmod(idx, 2)
    grid.paste(im, (gap + c * (w + gap), gap + r * (h + gap)))
grid.resize((1600, int(grid.height * 1600 / grid.width)), Image.LANCZOS).save(sys.argv[5], optimize=True)`,
  ...tiles,
  join(IMG, "preview-themes.png"),
]);
for (const t of tiles) rmSync(t);
console.log("✔ v2/images/preview-themes.png");
