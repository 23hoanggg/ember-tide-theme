# Ember Tide V2

Warm–cool color themes for **VS Code**, **Antigravity IDE**, **Cursor**, **Windsurf**, **Zed** and your terminal — built as a standalone V2 edition alongside [Ember Tide V1](https://github.com/23hoanggg/ember-tide-theme).

Ember Tide V2 combines **Ember Tide's signature warm–cool palette** with **VS Code Dark Modern–inspired 3D luminance depth** (~42 Lc dynamic range) and a **focused 8-hue color budget** (luminous periwinkle-ice variables, electric sky-blue functions, gleaming gold types, and rich ember accents), so code structure stands out effortlessly without visual fatigue or rainbow clutter.

![The four Ember Tide V2 themes](images/preview-themes.png)

## Themes

| Theme | Background | Best for |
|---|---|---|
| **Ember Tide V2** | night blue (`#171D28`) | everyday coding with rich 3D depth |
| **Ember Tide Light V2** | warm paper (`#FAF7F1`) | daylight and bright rooms, crisp jewel-toned ink |
| **Ember Tide Graphite V2** | neutral gray (`#1C1B22`) | seamless switching between editor and dark-mode browser docs |
| **Ember Tide Neon V2** | deep indigo (`#0C0F23`) | vivid night coding without halation |

Each theme also ships as a **No Italic** variant (8 themes total) and never uses bold syntax styling.

![Ember Tide V2 — TypeScript](images/preview-typescript.png)
![Ember Tide V2 — TSX](images/preview-tsx.png)
![Ember Tide V2 — Python](images/preview-python.png)

## What's different from Ember Tide V1

- **3D luminance depth (instead of flat even brightness):** luminous peaks (`type`, `func`, `variable`), rich mid-tones (`property`, `number`, `typeBuiltin`, `attribute`), deep saturated anchors (`keyword`, `string`, `tag`, `parameter`, `special`), and crisp recessed chrome (`comment`, `punctuation`, `operator`).
- **Focused color budget (8 distinct hues):** consolidates V1's 15 hues into cohesive families, eliminating rainbow clutter while separating `variable`, `property`, and `parameter` cleanly (where Dark Modern groups them into one color).
- **Luminous periwinkle-ice variables:** distinctive `#A9C7FF` (Dark) / `#2A4494` (Light) everyday identifiers inspired by Dark Modern / Light Modern readability — unmistakably colored without plain-white flatness or skin-peach fatigue, separated cleanly (`ΔE2000 ≥ 14.8`) from functions, keywords, and properties.
- **Consistent italic policy (zero bold):** italic is reserved exclusively for prose (`comment`, `commentDoc`), self-references (`this`/`self`/`super`), function `parameter`, and metadata (`@Decorator`, JSX `attribute`, Rust `'lifetime`, generic `<T>`).

## Palette

| Role | Layer | Ember Tide V2 | Light V2 | Graphite V2 | Neon V2 |
|---|---|---|---|---|---|
| Background | — | `#171D28` | `#FAF7F1` | `#1C1B22` | `#0C0F23` |
| Type / class | Peak | `#FED26E` | `#6E4600` | `#F6CE74` | `#FFD364` |
| Function / method | Peak | `#5BCEFF` | `#00689E` | `#5CC6F5` | `#3CCBFF` |
| Variable | Peak (Periwinkle Ice) | `#A9C7FF` | `#2A4494` | `#A8C1F0` | `#A2C4FF` |
| Property / field | Mid | `#62C9BE` | `#047972` | `#6AC3B9` | `#2ACCBB` |
| Decorator / attribute *(italic)* | Mid | `#63C3AE` | `#047C6A` | `#6BBEAB` | `#38C5A9` |
| Number / constant / boolean | Mid | `#FF9856` | `#9C4100` | `#FD9658` | `#FF8E47` |
| Built-in type (`string`, `int`…) | Mid | `#CFA75C` | `#926720` | `#C8A361` | `#CFA23E` |
| Namespace / module | Deep | `#C2A05B` | `#916D31` | `#BC9F63` | `#C29E44` |
| String | Deep | `#88BA70` | `#3A7016` | `#8AB675` | `#79BD55` |
| Keyword | Deep | `#C487FE` | `#630397` | `#C089F7` | `#CA7DFE` |
| `this` / `self` *(italic)* | Deep | `#A98FF6` | `#6E43A8` | `#A891EE` | `#A889FE` |
| Parameter *(italic)* | Deep | `#FA8688` | `#A62132` | `#F3898A` | `#FE7E84` |
| Tag (HTML / JSX) | Deep | `#FD7DA1` | `#970342` | `#F681A1` | `#FE76A0` |
| Bracket | Chrome | `#AAB4C2` | `#5E6876` | `#ACB2BA` | `#A8B1C6` |
| Punctuation | Chrome | `#8F99A7` | `#7B838F` | `#9198A0` | `#8D95AD` |
| Comment *(italic)* | Chrome | `#818D9F` | `#7C8795` | `#858C96` | `#7E89A3` |

## Install

### VS Code, Antigravity IDE, Cursor, Windsurf, VSCodium
Search **“Ember Tide V2”** (`whythohh.ember-tide-v2`) in Extensions, then switch theme with <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>K</kbd> <kbd>Ctrl</kbd>/<kbd>Cmd</kbd>+<kbd>T</kbd>.

### Zed
Search **“Ember Tide V2”** (`ember-tide-v2-theme`) in `zed: extensions`, then pick it via `theme selector: toggle`.
For matching LSP semantic colors in Zed, paste [`extras/zed-semantic-token-rules.json`](extras/zed-semantic-token-rules.json) into `global_lsp_settings.semantic_token_rules` in your Zed `settings.json`.

### Terminals
Matching palettes for Ptyxis, Windows Terminal, iTerm2, Ghostty, Kitty, Alacritty, WezTerm, Konsole and GNOME Terminal live in [`terminals/`](terminals/).

## License

[MIT](LICENSE)
