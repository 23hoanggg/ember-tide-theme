// Ember Tide V2 — tập hợp toàn bộ 8 biến thể Version 2 (4 bản chính + 4 bản No Italic).
// Tách biệt hoàn toàn với bảng màu V1 ở gốc repo để dễ so sánh trực quan và thử nghiệm độc lập.
import dark from "./palettes/dark.mjs";
import darkNoItalic from "./palettes/dark-noitalic.mjs";
import light from "./palettes/light.mjs";
import lightNoItalic from "./palettes/light-noitalic.mjs";
import graphite from "./palettes/graphite.mjs";
import graphiteNoItalic from "./palettes/graphite-noitalic.mjs";
import neon from "./palettes/neon.mjs";
import neonNoItalic from "./palettes/neon-noitalic.mjs";

export { dark, light, graphite, neon };
export const variants = [dark, darkNoItalic, light, lightNoItalic, graphite, graphiteNoItalic, neon, neonNoItalic];
export const baseVariants = [dark, light, graphite, neon];
