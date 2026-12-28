// Báo cáo chất lượng & so sánh cường độ Dark Modern / V1 / V2 cho Ember Tide V2 (8 họ màu, dải 3D kiểu Dark Modern).
// Dùng: node v2/report.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { variants, baseVariants } from "./palette.mjs";
import { vscodeThemeV2, zedStyleV2 } from "./build.mjs";
import { publicVariants as v1PublicVariants } from "../palette.mjs";
import { contrast, de2000, oklch } from "../scripts/lib/color.mjs";
import { apca } from "../private/tools/balance.mjs";
import { vscodeThemeFor } from "../src/vscode.mjs";
import { tokenize, loadBuiltinTheme, scopeFor, hasGrammar } from "../tools/tokenize.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sampleDir = path.join(ROOT, "tools", "samples");
const CORE_SAMPLES = ["pdf.service.ts", "UploadForm.tsx", "pipeline.py", "server.go", "parser.rs", "styles.css"];
const samples = CORE_SAMPLES.map((f) => path.join(sampleDir, f)).filter((f) => fs.existsSync(f) && hasGrammar(scopeFor(f)));

// 4 tầng độ sáng kiểu Dark Modern (trên nền tối: sáng đỉnh → trung → sâu đậm sắc → khung; trên nền sáng: mực sâu → trung → phụ → khung)
const LAYERS = {
  peak: ["type", "func", "variable"],
  mid: ["number", "property", "typeBuiltin", "attribute"],
  deep: ["string", "keyword", "tag", "parameter", "special"],
  chrome: ["operator", "bracket", "punctuation", "comment"],
};

// 8 họ màu cốt lõi cần tách rõ (ΔE2000 ≥ 10)
const CORE_8 = ["type", "func", "variable", "property", "number", "string", "keyword", "tag"];

const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;

async function measureTheme(theme) {
  const bg = theme.colors["editor.background"];
  let n = 0, C = 0, cr = 0, lcSum = 0;
  const lcs = [];
  for (const f of samples) {
    for (const line of await tokenize(theme, f)) {
      for (const [text, color] of line) {
        const k = text.replace(/\s/g, "").length;
        if (!k) continue;
        const [, c] = oklch(color);
        const lc = apca(color, bg);
        n += k;
        C += c * k;
        cr += contrast(color, bg) * k;
        lcSum += lc * k;
        lcs.push([lc, k]);
      }
    }
  }
  const meanLc = lcSum / n;
  const lcStd = Math.sqrt(lcs.reduce((acc, [lc, k]) => acc + k * (lc - meanLc) ** 2, 0) / n);
  return { C: C / n, contrast: cr / n, meanLc, lcStd, files: samples.length };
}

const dm = await measureTheme(loadBuiltinTheme("dark_modern.json"));
const lm = await measureTheme(loadBuiltinTheme("light_modern.json"));
console.log(`Mốc tham chiếu VS Code (${dm.files} file mẫu):`);
console.log(`  Dark Modern:  Chroma TB=${dm.C.toFixed(3)} | APCA TB=${dm.meanLc.toFixed(1)} | Độ phân tán Lc (σ)=${dm.lcStd.toFixed(1)} | WCAG TB=${dm.contrast.toFixed(1)}:1`);
console.log(`  Light Modern: Chroma TB=${lm.C.toFixed(3)} | APCA TB=${lm.meanLc.toFixed(1)} | Độ phân tán Lc (σ)=${lm.lcStd.toFixed(1)} | WCAG TB=${lm.contrast.toFixed(1)}:1`);

let failed = 0;

for (const P2 of baseVariants) {
  const v1Id = P2.id.replace("-v2", "");
  const P1 = v1PublicVariants.find((v) => v.id === v1Id);
  const bg = P2.ui.bg;
  const isLight = P2.type === "light";

  console.log(`\n====================================================================`);
  console.log(`${P2.name} (${P2.type}, bg=${bg}) — 8-Hue, Dark Modern Depth`);
  console.log(`====================================================================`);

  const stats = (P) =>
    Object.fromEntries(
      Object.entries(LAYERS).map(([k, roles]) => [
        k,
        {
          lc: avg(roles.map((r) => apca(P.syntax[r], P.ui.bg))),
          c: avg(roles.map((r) => oklch(P.syntax[r])[1])),
        },
      ]),
    );
  const s1 = stats(P1), s2 = stats(P2);
  console.log("Phân tầng độ sáng & độ đậm sắc (APCA Lc | Chroma OKLCH):");
  for (const k of ["peak", "mid", "deep", "chrome"]) {
    console.log(
      `  ${k.padEnd(7)} V1: Lc=${s1[k].lc.toFixed(1).padStart(4)}, C=${s1[k].c.toFixed(3)}   →   V2: Lc=${s2[k].lc.toFixed(1).padStart(4)}, C=${s2[k].c.toFixed(3)}`,
    );
  }
  const allCode = [...LAYERS.peak, ...LAYERS.mid, ...LAYERS.deep];
  const range1 = Math.max(...allCode.map((r) => apca(P1.syntax[r], P1.ui.bg))) - apca(P1.syntax.comment, P1.ui.bg);
  const range2 = Math.max(...allCode.map((r) => apca(P2.syntax[r], bg))) - apca(P2.syntax.comment, bg);
  const m1 = await measureTheme(vscodeThemeFor(P1));
  const m2 = await measureTheme(vscodeThemeV2(P2));
  console.log(`  Biên độ động (max code − comment): V1=${range1.toFixed(1)} Lc → V2=${range2.toFixed(1)} Lc`);
  console.log(
    `  Độ phân tán Lc (σ) trên code thật: V1=${m1.lcStd.toFixed(1)} → V2=${m2.lcStd.toFixed(1)} | Chroma TB: V1=${m1.C.toFixed(3)} → V2=${m2.C.toFixed(3)}`,
  );

  const checks = [];
  const check = (name, ok, detail) => {
    checks.push({ name, ok, detail });
    if (!ok) failed++;
  };

  // 1. Tách màu ≥ 10 ΔE giữa 8 họ màu chính + các cặp cùng họ khác tầng
  let minCore = [Infinity, "", ""];
  for (let i = 0; i < CORE_8.length; i++) {
    for (let j = i + 1; j < CORE_8.length; j++) {
      const a = CORE_8[i], b = CORE_8[j];
      const d = de2000(P2.syntax[a], P2.syntax[b]);
      if (d < minCore[0]) minCore = [d, a, b];
    }
  }
  check("tách màu giữa 8 họ màu chính (ΔE ≥ 10)", minCore[0] >= 10, `min=${minCore[0].toFixed(2)} (${minCore[1]}↔${minCore[2]})`);
  check("tách màu type ↔ typeBuiltin (ΔE ≥ 10)", de2000(P2.syntax.type, P2.syntax.typeBuiltin) >= 10, `${de2000(P2.syntax.type, P2.syntax.typeBuiltin).toFixed(2)} ΔE`);
  check("tách màu variable ↔ parameter (ΔE ≥ 10)", de2000(P2.syntax.variable, P2.syntax.parameter) >= 10, `${de2000(P2.syntax.variable, P2.syntax.parameter).toFixed(2)} ΔE`);

  // 2. Độ đọc được (WCAG) & độ đậm sắc (không nhợt nhạt!)
  const minCodeWcag = Math.min(...allCode.map((r) => contrast(P2.syntax[r], bg)));
  const commentLc = apca(P2.syntax.comment, bg);
  const commentWcag = contrast(P2.syntax.comment, bg);
  check("độ đọc toàn bộ vai trò code", minCodeWcag >= (isLight ? 4.5 : 6.2), `min=${minCodeWcag.toFixed(2)}:1`);
  check("comment rõ nhưng chìm dưới code", commentWcag >= (isLight ? 3.3 : 4.8) && range2 >= (isLight ? 25 : 38), `comment Lc=${commentLc.toFixed(1)}, WCAG=${commentWcag.toFixed(2)}:1, range=${range2.toFixed(1)} Lc`);
  check("màu không bị nhợt nhạt (Chroma TB ≥ 0.068)", m2.C >= 0.068, `C TB=${m2.C.toFixed(3)} (Dark Modern=${dm.C.toFixed(3)})`);
  check("phân tách chiều sâu sáng rõ hơn V1 (σ V2 > σ V1)", m2.lcStd > m1.lcStd + 1.5, `σ: ${m1.lcStd.toFixed(1)} → ${m2.lcStd.toFixed(1)}`);

  // 3. Quy tắc không in đậm & No Italic sạch
  const thNormal = vscodeThemeV2(P2);
  const P2NoIt = variants.find((v) => v.noItalic && v.name === `${P2.name} No Italic`);
  const thNoIt = vscodeThemeV2(P2NoIt);
  const noBold = [...thNormal.tokenColors, ...thNoIt.tokenColors].every((r) => !/bold/.test(r.settings.fontStyle || ""));
  const noItClean =
    thNoIt.tokenColors.every((r) => !/italic/.test(r.settings.fontStyle || "")) &&
    Object.values(thNoIt.semanticTokenColors).every((v) => typeof v !== "object" || !v.italic) &&
    Object.values(zedStyleV2(P2NoIt).syntax).every((v) => v.font_style !== "italic");
  check("không dùng chữ in đậm (VS Code)", noBold, "0 rule bold");
  check("bản No Italic bỏ sạch chữ nghiêng (VS Code + Zed)", noItClean, P2NoIt.name);

  for (const c of checks) {
    console.log(`  ${c.ok ? "✔" : "✘"} ${c.name}: ${c.detail}`);
  }
}

if (failed > 0) {
  console.error(`\n✘ Có ${failed} tiêu chí chưa đạt.`);
  process.exitCode = 1;
} else {
  console.log("\n✔ Toàn bộ 4 biến thể V2 (và 4 bản No Italic) đạt chuẩn Dark Modern depth + 8-Hue + Rich Ember Tide!");
}
