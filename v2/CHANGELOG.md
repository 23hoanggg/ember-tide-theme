# Changelog — Ember Tide V2

## 2.0.0

Initial standalone release of **Ember Tide V2** (separate extension `whythohh.ember-tide-v2`, keeping Ember Tide V1 untouched).

### Highlights
- **Dark Modern–inspired 3D luminance depth (~40–44 Lc dynamic range on dark themes, ~33 Lc on Light):** replaces V1's flat brightness band with distinct depth layers — luminous peaks (`type`, `func`, `variable`), rich mid-tones (`property`, `number`, `typeBuiltin`, `attribute`), deep saturated structural anchors (`keyword`, `string`, `tag`, `parameter`, `special`), and crisp recessed chrome (`comment`, `punctuation`, `operator`).
- **Focused color budget (8 vivid signature hues):** consolidates V1's 15 scattered hues into cohesive families — reducing visual noise while preserving Ember Tide's warm–cool identity.
- **Luminous periwinkle-ice variables (`#A9C7FF` Dark / `#2A4494` Light / `#A8C1F0` Graphite / `#A2C4FF` Neon):** distinctive, non-white, non-peach everyday identifiers inspired by Dark Modern / Light Modern readability, cleanly separated (`ΔE2000 ≥ 14.8`) from sky-blue functions, teal properties, and deep violet keywords.
- **Crisp bracket visibility:** tuned both `syntax.bracket` and the 6 nested `accents` colors for clear bracket pair tracing without glaring white punctuation.
- **Consistent italic policy (zero bold):** italic reserved strictly for prose (`comment`, `commentDoc`), self-references (`this`/`self`/`super`), function `parameter`, and metadata (`@Decorator`, JSX `attribute`, Rust `'lifetime`, generic `<T>`). All 4 themes also ship with **No Italic** variants.
- **8 themes included:** Ember Tide V2, Light V2, Graphite V2, Neon V2 + 4 No Italic variants, plus matching Markdown preview CSS, Zed theme bundle, and 9 terminal palettes.
