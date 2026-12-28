// Ember Tide Light V2 — hiệu chỉnh theo cường độ mực sâu sắc nét của VS Code Light Modern trên nền giấy ấm #FAF7F1.
// Giữ trọn 8 họ màu đặc trưng Ember Tide (variable dùng mực san hô nâu ấm giàu sắc thay vì xám nhạt),
// phân tầng mực rộng ~28 Lc để comment/dấu câu lùi rõ dưới chữ code đậm sắc.
import { ui as v1Ui, ansi } from "../../palettes/light.mjs";

export const ui = {
  ...v1Ui,
  fg: "#242A34",
  accent: "#00689E",
};

export const syntax = {
  // Tầng 4 — Khung cú pháp & chú thích (mực xám sạch, lùi rõ dưới toàn bộ chữ code)
  comment: "#7C8795", // Lc ~59.4, WCAG ~3.4:1 — sạch và tách hẳn khỏi chữ code 68–88
  commentDoc: "#72808F", // Lc ~63.0
  punctuation: "#7B838F", // Lc ~61.2
  bracket: "#5E6876", // Lc ~73.5 — sắc nét, dễ dò ngoặc trên nền giấy ấm
  operator: "#5A7B88", // Lc ~66.9
  ghost: "#AFA89F",

  // Tầng 3 — Mực trung giàu sắc (Lc 68–75)
  namespace: "#916D31", // Họ Vàng cổ dịu (Lc ~68.3, WCAG ≥ 4.6:1)
  typeBuiltin: "#926720", // Họ Vàng mật ong (Lc ~70.3, WCAG ≥ 4.6:1, tách ≥10.5 ΔE khỏi type vàng đồng đậm)
  attribute: "#047C6A", // Họ Ngọc lục bảo (nghiêng, Lc ~70.2)
  property: "#047972", // Họ Xanh ngọc Thủy triều (Lc ~71.0, C=0.090) — sạch sắc, không bị xám đục
  string: "#3A7016", // Họ Xanh lá sâu tươi (Lc ~75.0, C=0.132)

  // Tầng 2 — Mực rực rõ (Lc 78–80)
  number: "#9C4100", // Họ Cam cháy đậm (Lc ~78.2, C=0.140)
  regex: "#97326A", // Họ Đỏ mận (Lc ~78.9)
  parameter: "#A62132", // Họ Đỏ san hô (nghiêng, Lc ~79.1, C=0.167)
  special: "#6E43A8", // Họ Tím sâu (nghiêng, H=300°, Lc ~78.9 — tách >13 ΔE khỏi variable xanh chàm)
  escape: "#7A5002",

  // Tầng 1 — Mực đậm sâu giàu sắc (Lc 75–88 — sắc nét kiểu Light Modern)
  func: "#00689E", // Họ Xanh đại dương sắc nét (H=242°, Lc ~74.9, C=0.117 — tách >15 ΔE khỏi variable xanh chàm)
  type: "#6E4600", // Họ Vàng đồng sâu (Lc ~83.2, C=0.098, tách >11 ΔE khỏi typeBuiltin)
  tag: "#970342", // Họ Đỏ san hô đậm (Lc ~83.0, C=0.173)
  variable: "#2A4494", // Mực xanh chàm Periwinkle (H=267°, Lc ~85.4, C=0.135 — nổi bật chuẩn gu Light Modern, không đơn điệu!)
  keyword: "#630397", // Họ Tím thạch anh sâu rực (Lc ~87.8, C=0.201)
};

// 6 màu ngoặc lồng nhau bám đúng tông V2, đậm rõ hơn để dễ dò cặp ngoặc trên nền giấy ấm
export const accents = ["#1B6E9A", "#7C45A1", "#8C6314", "#157972", "#A44E1A", "#417828"];

export { ansi };

export default { id: "light-v2", name: "Ember Tide Light V2", type: "light", publish: false, ui, syntax, accents, ansi };
