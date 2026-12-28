// Ember Tide Graphite V2 — độ phân tầng 3D kiểu Dark Modern (~40 Lc) kết hợp nền xám trung tính (#1C1B22)
// và Chroma dịu hơn Dark ~10% đúng chất êm mắt của Graphite — giữ nguyên 8 họ màu sạch, không nhợt nhạt.
import { ui as v1Ui, ansi } from "../../palettes/graphite.mjs";

export const ui = {
  ...v1Ui,
  fg: "#DBDCE2",
  accent: "#5CC6F5",
};

export const syntax = {
  // Tầng 4 — Khung cú pháp & chú thích
  comment: "#858C96", // Lc ~38.7
  commentDoc: "#8B939D", // Lc ~42.1
  punctuation: "#9198A0", // Lc ~44.7
  bracket: "#ACB2BA", // Lc ~58.5 — rõ nét dễ dò cặp ngoặc
  operator: "#8CABB7", // Lc ~52.5
  ghost: "#626871",

  // Tầng 3 — Màu sâu giàu sắc (Lc 49–55)
  special: "#A891EE", // Họ Tím sâu (nghiêng)
  keyword: "#C089F7", // Họ Tím sâu giàu sắc (Lc ~50.2, C=0.163)
  tag: "#F681A1", // Họ Đỏ san hô
  parameter: "#F3898A", // Họ Đỏ san hô (nghiêng)
  namespace: "#BC9F63", // Họ Vàng cổ trầm
  string: "#8AB675", // Họ Xanh lá sâu dịu (Lc ~54.7)
  regex: "#EB93BD",

  // Tầng 2 — Màu trung giàu sắc (Lc 56–61)
  typeBuiltin: "#C8A361", // Họ Vàng mật ong (tách ≥11 ΔE với type vàng sáng)
  attribute: "#6BBEAB", // Họ Ngọc lục bảo (nghiêng)
  property: "#6AC3B9", // Họ Xanh ngọc Thủy triều (Lc ~60.4)
  number: "#FD9658", // Họ Cam than hồng rực (Lc ~59.0, C=0.144)

  // Tầng 1 — Điểm sáng đỉnh (Lc 64–78)
  variable: "#A8C1F0", // Xanh băng Periwinkle dịu (H=263°, Lc ~67.1, C=0.072 — rõ sắc, êm mắt chuẩn Graphite)
  func: "#5CC6F5", // Họ Xanh trời sáng rõ (H=230°, Lc ~64.1, C=0.118) — tách ≥14.7 ΔE khỏi variable
  escape: "#ECC772",
  type: "#F6CE74", // Họ Vàng kim sáng (Lc ~78.3)
};

// 6 màu ngoặc lồng nhau sáng rõ vừa phải, giữ nét êm mắt của Graphite
export const accents = ["#78BCE0", "#BF94DB", "#DAB66D", "#6EC0B8", "#DC9D74", "#94BD83"];

export { ansi };

export default { id: "graphite-v2", name: "Ember Tide Graphite V2", type: "dark", publish: false, ui, syntax, accents, ansi };
