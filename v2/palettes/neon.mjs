// Ember Tide Neon V2 — độ phân tầng 3D sâu kiểu Dark Modern (~44 Lc) trên nền đêm chàm #0C0F23
// với Chroma Neon rực sạch cho cả 8 họ màu: tầng sâu (keyword/string/tag) cực đậm đà, tầng đỉnh (type/func/variable) phát sáng sắc nét!
import { ui as v1Ui, ansi } from "../../palettes/neon.mjs";

export const ui = {
  ...v1Ui,
  fg: "#DEE5F6",
  accent: "#3CCBFF",
};

export const syntax = {
  // Tầng 4 — Khung đêm chàm sạch
  comment: "#7E89A3", // Lc ~38.6, WCAG ~5.4:1
  commentDoc: "#8491AD", // Lc ~42.4
  punctuation: "#8D95AD", // Lc ~44.8
  bracket: "#A8B1C6", // Lc ~59.0 — rõ nét trên nền đêm chàm
  operator: "#7DADBD", // Lc ~53.4
  ghost: "#5A647F",

  // Tầng 3 — Đèn Neon sâu đậm sắc (Lc 48–57, Chroma cực giàu)
  special: "#A889FE", // Họ Tím điện sâu (nghiêng)
  keyword: "#CA7DFE", // Họ Tím điện sâu rực (Lc ~49.9, C=0.193)
  tag: "#FE76A0", // Họ Hồng đỏ điện rực (Lc ~52.5, C=0.170)
  parameter: "#FE7E84", // Họ Đỏ san hô điện (nghiêng)
  namespace: "#C29E44", // Họ Vàng điện trầm
  string: "#79BD55", // Họ Xanh lá điện sâu (Lc ~56.9, C=0.154 — rực sạch mà hết halation!)
  regex: "#FE85C7",

  // Tầng 2 — Đèn Neon trung rực (Lc 58–64)
  typeBuiltin: "#CFA23E", // Họ Vàng mật ong điện (tách ≥11 ΔE với type vàng đỉnh)
  attribute: "#38C5A9", // Họ Ngọc điện (nghiêng)
  property: "#2ACCBB", // Họ Xanh ngọc điện rực (Lc ~63.4, C=0.128)
  number: "#FF8E47", // Họ Cam điện bùng sáng (Lc ~59.0, C=0.162)

  // Tầng 1 — Điểm sáng Neon đỉnh (Lc 67–83)
  variable: "#A2C4FF", // Xanh băng Periwinkle Neon (H=261°, Lc ~69.7, C=0.092 — sắc sáng nổi bật, tách ≥15.7 ΔE mọi màu!)
  func: "#3CCBFF", // Họ Xanh trời điện sáng rực (H=228°, Lc ~66.8, C=0.138)
  escape: "#F9C840",
  type: "#FFD364", // Họ Vàng điện rực rỡ (Lc ~82.6, C=0.137)
};

// 6 màu ngoặc ánh neon sáng rõ, dễ dò cặp ngoặc lồng nhau
export const accents = ["#66C4F5", "#CC8CF2", "#EAC04A", "#41C9BE", "#EE9960", "#88CC6A"];

export { ansi };

export default { id: "neon-v2", name: "Ember Tide Neon V2", type: "dark", publish: false, ui, syntax, accents, ansi };
