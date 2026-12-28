// Build toàn bộ đầu ra cho Ember Tide V2 từ v2/palettes/*.mjs mà không chạm vào bản V1 ở thư mục gốc.
// Áp dụng quy tắc in nghiêng thống nhất của V2 (không in đậm):
//   In nghiêng: comment/doc, this/self/super, parameter, metadata (decorator/@annotation, HTML/JSX attribute, lifetime, generic <T>)
//   Giữ đứng:   keyword, func, type, variable, property, string, number, tag, operator, punctuation
//   Bản No Italic: bỏ toàn bộ chữ nghiêng ở cả VS Code và Zed.
// Dùng:
//   node v2/build.mjs             -> sinh VS Code (v2/themes/), Zed (v2/zed/, v2/extras/), Terminal (v2/terminals/)
//   node v2/build.mjs --previews  -> sinh thêm ảnh so sánh V1 vs V2 trong v2/previews/
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { variants, baseVariants, dark as darkV2 } from "./palette.mjs";
import { publicVariants as v1PublicVariants } from "../palette.mjs";
import { vscodeThemeFor } from "../src/vscode.mjs";
import { zedStyleFor } from "../src/zed.mjs";
import { terminalFilesFor } from "../src/terminals.mjs";
import { markdownPreviewCss } from "../src/markdown.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");

const write = (relPath, data) => {
  const full = join(HERE, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, typeof data === "string" ? data : JSON.stringify(data, null, 2) + "\n");
};

// Ánh xạ tên file VS Code gọn gàng cho từng biến thể V2
const themeFile = (P) => {
  const map = {
    "dark-v2": "ember-tide-v2",
    "noitalic-v2": "ember-tide-v2-noitalic",
    "light-v2": "ember-tide-light-v2",
    "light-noitalic-v2": "ember-tide-light-v2-noitalic",
    "graphite-v2": "ember-tide-graphite-v2",
    "graphite-noitalic-v2": "ember-tide-graphite-v2-noitalic",
    "neon-v2": "ember-tide-neon-v2",
    "neon-noitalic-v2": "ember-tide-neon-v2-noitalic",
  };
  return `themes/${map[P.id]}-color-theme.json`;
};

// Danh sách rule metadata cần in nghiêng đồng nhất trong V2 (V1 chỉ in nghiêng JSX attribute mà quên decorator/annotation)
const V2_ITALIC_TOKEN_NAMES = new Set([
  "Decorator / attribute",
  "Python decorator",
  "Python builtin decorator",
  "C# / Java annotation",
  "Prisma attribute",
  "Proto option",
  "Attribute (Swift/C++/PHP/PowerShell)",
]);
const V2_ITALIC_SEMANTIC_KEYS = ["decorator", "class.decorator", "function.decorator", "method.decorator"];

// Chuẩn hóa theme VS Code cho V2: thêm in nghiêng đồng nhất cho metadata/decorator (trừ bản No Italic), luôn không in đậm
export function vscodeThemeV2(P) {
  const theme = vscodeThemeFor(P);
  if (!P.noItalic) {
    for (const r of theme.tokenColors) {
      if (V2_ITALIC_TOKEN_NAMES.has(r.name)) {
        r.settings = { ...r.settings, fontStyle: "italic" };
      }
    }
    for (const k of V2_ITALIC_SEMANTIC_KEYS) {
      const cur = theme.semanticTokenColors[k];
      if (typeof cur === "string") theme.semanticTokenColors[k] = { foreground: cur, italic: true };
      else if (cur && typeof cur === "object") theme.semanticTokenColors[k] = { ...cur, italic: true };
    }
  }
  return theme;
}

// Chuẩn hóa style Zed cho V2: đồng bộ in nghiêng cho attribute/decorator (trừ bản No Italic)
export function zedStyleV2(P) {
  const style = zedStyleFor(P);
  if (!P.noItalic && style.syntax.attribute) {
    style.syntax.attribute = { ...style.syntax.attribute, font_style: "italic" };
  }
  return style;
}

// Chỉ chạy build khi gọi trực tiếp `node v2/build.mjs` (tránh side-effect khi import từ report.mjs)
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
// 1. VS Code themes (8 biến thể V2) + Markdown preview CSS
for (const P of variants) {
  write(themeFile(P), vscodeThemeV2(P));
}
write("themes/markdown-preview.css", markdownPreviewCss(variants));

// 2. Zed theme bundle + semantic token rules (cho Ember Tide V2 Dark)
const zedThemeV2 = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Ember Tide V2",
  author: "Hoang",
  themes: variants.map((P) => ({ name: P.name, appearance: P.type, style: zedStyleV2(P) })),
};
write("zed/themes/ember-tide-v2.json", zedThemeV2);

const s = darkV2.syntax;
const zedSemanticRulesV2 = [
  { token_type: "decorator", foreground_color: s.attribute, font_style: "italic" },
  { token_type: "function", token_modifiers: ["decorator"], foreground_color: s.attribute, font_style: "italic" },
  { token_type: "method", token_modifiers: ["decorator"], foreground_color: s.attribute, font_style: "italic" },
  { token_type: "namespace", foreground_color: s.namespace },
  { token_type: "parameter", token_modifiers: ["readonly"], foreground_color: s.property, font_style: "normal" },
  { token_type: "parameter", foreground_color: s.parameter, font_style: "italic" },
  { token_type: "typeParameter", foreground_color: s.type, font_style: "italic" },
  { token_type: "variable", token_modifiers: ["defaultLibrary"], foreground_color: s.special, font_style: "italic" },
  { token_type: "variable", foreground_color: s.variable },
  { token_type: "property", foreground_color: s.property },
  { token_type: "field", foreground_color: s.property },
  { token_type: "function", foreground_color: s.func },
  { token_type: "method", foreground_color: s.func },
];
write("extras/zed-semantic-token-rules.json", zedSemanticRulesV2);

// 3. Terminal palettes (chỉ 4 biến thể chính — terminal không phân biệt No Italic)
for (const P of baseVariants) {
  for (const [file, content] of terminalFilesFor(P)) {
    write(join("terminals", file), content);
  }
}

console.log(`✔ V2 build xong: ${variants.map((v) => v.name).join(", ")} → v2/themes/, v2/zed/, v2/extras/, v2/terminals/`);

// 4. Tuỳ chọn --previews: render ảnh so sánh trực quan V1 vs V2 (+ 3-way với VS Code Dark Modern)
if (process.argv.includes("--previews")) {
  const { tokenize, loadBuiltinTheme } = await import("../tools/tokenize.mjs");
  const sampleTs = join(ROOT, "tools", "samples", "pdf.service.ts");
  const samplePy = join(ROOT, "tools", "samples", "pipeline.py");
  const sampleTsx = join(ROOT, "tools", "samples", "UploadForm.tsx");
  const renderPy = join(HERE, "render.py");
  mkdirSync(join(HERE, "previews"), { recursive: true });

  const renderCompare = async (outName, sample, from, to, active, P1, P2, label = "") => {
    const tok1 = (await tokenize(vscodeThemeFor(P1), sample)).slice(from, to);
    const tok2 = (await tokenize(vscodeThemeV2(P2), sample)).slice(from, to);
    const spec = join(tmpdir(), `ember-v2-${outName}.json`);
    const sfx = label ? ` — ${label}` : "";
    writeFileSync(
      spec,
      JSON.stringify({
        width: 920,
        panels: [
          { title: `${P1.name} (V1 — 15 colors, flat Lc)${sfx}`, ui: P1.ui, tokens: tok1, active },
          { title: `${P2.name} (V2 — 8 colors, Dark Modern depth)${sfx}`, ui: P2.ui, tokens: tok2, active },
        ],
      }),
    );
    execFileSync("python3", [renderPy, spec, join(HERE, "previews", outName)]);
    rmSync(spec);
    console.log(`✔ preview: v2/previews/${outName}`);
  };

  for (const [v1Id, v2Id, outName] of [
    ["dark", "dark-v2", "compare-dark.png"],
    ["light", "light-v2", "compare-light.png"],
    ["graphite", "graphite-v2", "compare-graphite.png"],
    ["neon", "neon-v2", "compare-neon.png"],
  ]) {
    const P1 = v1PublicVariants.find((v) => v.id === v1Id);
    const P2 = baseVariants.find((v) => v.id === v2Id);
    await renderCompare(outName, sampleTs, 10, 32, 9, P1, P2);
  }

  const darkV1 = v1PublicVariants.find((v) => v.id === "dark");
  await renderCompare("compare-dark-python.png", samplePy, 0, 22, 15, darkV1, darkV2, "Python");
  await renderCompare("compare-dark-tsx.png", sampleTsx, 0, 26, 12, darkV1, darkV2, "TSX / JSX");

  // Ảnh so sánh 3 chiều: VS Code Dark Modern vs Ember Tide V1 vs Ember Tide V2
  const dm = loadBuiltinTheme("dark_modern.json");
  const dmUi = {
    bg: dm.colors["editor.background"],
    bgDeep: "#181818",
    bgPanel: "#181818",
    bgLine: "#282828",
    borderSoft: "#2B2B2B",
    listSelected: "#04395E",
    fgBright: "#FFFFFF",
    fgSoft: "#CCCCCC",
    fgDim: "#6E7681",
    fgActiveLineNr: "#CCCCCC",
  };
  const spec3 = join(tmpdir(), "ember-v2-3way.json");
  writeFileSync(
    spec3,
    JSON.stringify({
      width: 920,
      panels: [
        { title: "VS Code Dark Modern (reference — 9 colors, 42 Lc range)", ui: dmUi, tokens: (await tokenize(dm, sampleTs)).slice(10, 32), active: 9 },
        { title: "Ember Tide V1 (15 colors, flat 10 Lc range)", ui: darkV1.ui, tokens: (await tokenize(vscodeThemeFor(darkV1), sampleTs)).slice(10, 32), active: 9 },
        { title: "Ember Tide V2 (8 colors, Dark Modern 42 Lc range)", ui: darkV2.ui, tokens: (await tokenize(vscodeThemeV2(darkV2), sampleTs)).slice(10, 32), active: 9 },
      ],
    }),
  );
  execFileSync("python3", [renderPy, spec3, join(HERE, "previews", "compare-3way-darkmodern.png")]);
  rmSync(spec3);
  console.log("✔ preview: v2/previews/compare-3way-darkmodern.png");
}
}
