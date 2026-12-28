// Ember Tide V2 (Dark) — hiệu chỉnh theo cấu trúc cường độ 3D của VS Code Dark Modern (~42 Lc dynamic range),
// giữ trọn bản sắc màu ấm–lạnh của Ember Tide V1 nhưng gọn lại còn 8 họ màu sạch (từ 15 màu ở V1 → hết loạn màu, không nhợt nhạt):
//   - Tầng sáng đỉnh (Lc 68–81): type vàng rực, func xanh trời sáng, variable san hô ấm (giữ đúng chất Ember như #9CDCFE của Dark Modern)
//   - Tầng trung giàu sắc (Lc 58–64): number cam rực, property xanh ngọc sạch, attribute ngọc lục (nghiêng), typeBuiltin vàng mật ong
//   - Tầng sâu đậm sắc (Lc 49–56): string xanh lá sâu, keyword tím sâu giàu sắc, special tím sâu (nghiêng), tag & parameter đỏ san hô rực
//   - Tầng khung sạch (Lc 39–54): operator, bracket, punctuation, comment (ngang mức đọc rõ của Dark Modern #6A9955 Lc 39)
import { ui as v1Ui, ansi } from "../../palettes/dark.mjs";

export const ui = {
  ...v1Ui,
  fg: "#DCE3EE",
  accent: "#5BCEFF",
};

export const syntax = {
  // Tầng 4 — Khung cú pháp & chú thích (sạch, rõ ngang Dark Modern comment Lc 39 nhưng dấu câu dịu hơn Dark Modern)
  comment: "#818D9F", // Lc ~38.9, WCAG ~5.0:1 (ngang Dark Modern #6A9955 Lc 39.1)
  commentDoc: "#8795A7", // Lc ~42.7
  punctuation: "#8F99A7", // Lc ~45.0 — sạch hơn hẳn Dark Modern #CCCCCC (Lc 73.7)
  bracket: "#AAB4C2", // Lc ~59.0 — rõ nét dễ dò cặp ngoặc nhưng vẫn gọn hơn chữ code đỉnh
  operator: "#8AAEBC", // Lc ~53.7 — toán tử thủy triều sạch
  ghost: "#5C687B",

  // Tầng 3 — Màu sâu giàu sắc (Lc 49–56, Chroma cao — tạo chiều sâu 3D kiểu Dark Modern #569CD6 / #C586C0 / #CE9178)
  special: "#A98FF6", // Họ Tím sâu dịu (nghiêng, Lc ~48.9) — this, self, super
  keyword: "#C487FE", // Họ Tím sâu giàu sắc (Lc ~50.6, C=0.175) — xương sống điều khiển luồng chắc nặng
  tag: "#FD7DA1", // Họ Đỏ san hô rực (Lc ~52.9, C=0.159) — thẻ HTML/JSX
  parameter: "#FA8688", // Họ Đỏ san hô rực (nghiêng, Lc ~53.9, C=0.141) — tham số hàm nổi rõ khỏi variable ấm sáng
  namespace: "#C2A05B", // Họ Vàng cổ sâu (Lc ~53.2) — tiền tố React., std:: trầm hơn type vàng rực
  string: "#88BA70", // Họ Xanh lá sâu tươi (Lc ~56.0, C=0.115) — sâu như #CE9178 của Dark Modern, không át hàm/kiểu
  regex: "#F78FC2", // Họ Đỏ–Hồng — biểu thức chính quy

  // Tầng 2 — Màu trung giàu sắc (Lc 58–64 — tương đương tầng #4EC9B0 / #4FC1FF của Dark Modern)
  typeBuiltin: "#CFA75C", // Họ Vàng mật ong (Lc ~57.4, C=0.105) — tách ≥11 ΔE với type vàng rực mà vẫn giàu sắc vàng
  attribute: "#63C3AE", // Họ Ngọc lục bảo (nghiêng, Lc ~59.4, C=0.097) — decorator, JSX attribute
  property: "#62C9BE", // Họ Xanh ngọc Thủy triều (Lc ~62.7, C=0.098) — sạch sắc như #4EC9B0, tách hẳn khỏi variable
  number: "#FF9856", // Họ Cam than hồng rực (Lc ~60.2, C=0.148) — số, hằng, boolean

  // Tầng 1 — Điểm sáng đỉnh (Lc 68–81 — tương đương #DCDCAA / #9CDCFE của Dark Modern)
  variable: "#A9C7FF", // Xanh băng Periwinkle (H=263°, Lc ~70.5, C=0.086 — nổi bật, không trắng đơn điệu, không màu da, tách ≥14.8 ΔE mọi vai trò!)
  func: "#5BCEFF", // Họ Xanh trời sáng rực (H=229°, Lc ~68.1, C=0.124) — lời gọi hàm nổi bật, tách hẳn biến xanh băng
  escape: "#F4CB6D", // Họ Vàng sáng bên trong chuỗi xanh sâu
  type: "#FED26E", // Họ Vàng kim rực sáng (Lc ~81.0, C=0.128) — class, interface, kiểu dữ liệu
};

// 6 màu ngoặc lồng nhau bám đúng tông V2, đủ sáng rõ để dò cặp ngoặc nhanh mà không tranh spotlight với Tier 1
export const accents = ["#7BC3E8", "#CA9AE6", "#E5BE6C", "#6EC9C1", "#E5A275", "#9AC686"];

export { ansi };

export default { id: "dark-v2", name: "Ember Tide V2", type: "dark", publish: false, ui, syntax, accents, ansi };
