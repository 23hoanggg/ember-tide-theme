# Hướng dẫn phát hành Ember Tide V2 (Extension độc lập)

Ember Tide V2 phát hành như một extension riêng biệt, **không đè lên Ember Tide V1**:
- **VS Code Marketplace & Open VSX:** `whythohh.ember-tide-v2` (phiên bản `2.0.0`)
- **Zed Extensions:** `ember-tide-v2-theme` (thư mục `v2/zed` trong repo `23hoanggg/ember-tide-theme`)

---

## Bước 1 — Kiểm tra & đẩy code lên GitHub

*(Bắt buộc đẩy lên GitHub trước để Marketplace/Open VSX nạp được ảnh `v2/images/preview-*.png` và Zed lấy được `v2/zed`.)*

```sh
cd /home/hoang-fedora/coding/ember-tide-theme
npm --prefix v2 run report
npm --prefix v2 run check

git add .vscodeignore v2
git commit -m "feat: add standalone Ember Tide V2 extension (v2.0.0)"
git push origin main
```

---

## Bước 2 — Phát hành lên VS Code Marketplace

```sh
cd /home/hoang-fedora/coding/ember-tide-theme/v2
# (Nếu chưa đăng nhập vsce trên máy này: npx @vscode/vsce login whythohh)
npm run publish:vscode
```

Chờ ~5–10 phút để Marketplace duyệt tự động → tìm **"Ember Tide V2"** (`whythohh.ember-tide-v2`).

---

## Bước 3 — Phát hành lên Open VSX (cho Antigravity IDE, Cursor, Windsurf, VSCodium)

```sh
cd /home/hoang-fedora/coding/ember-tide-theme/v2
npm run publish:ovsx -- -p <OPEN_VSX_TOKEN>
```

Sau khi lên Open VSX, bạn tìm trực tiếp **"Ember Tide V2"** ngay trong kho Extensions của **Antigravity IDE / Cursor / Windsurf / VSCodium**.

---

## Bước 4 — Phát hành lên Zed Extensions

Bạn đã có sẵn bản fork tại `/home/hoang-fedora/coding/zed-extensions`:

```sh
cd /home/hoang-fedora/coding/zed-extensions
git submodule update --remote extensions/ember-tide-theme
```

Mở `extensions.toml` và thêm mục **`[ember-tide-v2-theme]`** (đúng thứ tự chữ cái, dùng chung submodule nhưng trỏ `path = "v2/zed"`):

```toml
[ember-tide-v2-theme]
submodule = "extensions/ember-tide-theme"
path = "v2/zed"
version = "2.0.0"
```

Commit, push lên fork và mở PR **"Add Ember Tide V2 theme"** vào `zed-industries/extensions:main`.

---

## Bước 5 — Dọn bản cài thử cục bộ (sau khi đã cài bản chính thức từ kho)

```sh
code --uninstall-extension hoang.ember-tide-theme-v2 2>/dev/null || true
rm -f ~/.config/zed/themes/ember-tide-v2.json
```
