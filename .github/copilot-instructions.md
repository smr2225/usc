# Project instructions

## Site architecture

- This is a static website. Pages are served as HTML and load their CSS, JavaScript, and JSON directly; there is no build step.
- Standard pages use shared styles (`main.css`, `embl.css`, `mble.css`), optional section/page styles, `js/boot.js`, and a page-specific script. `boot.js` loads the shared scripts in sequence; page scripts load their own JSON and render page content.
- Standard pages that use the shared header and footer set `data-inject="chrome"` and include the expected mount points (`main-menu`, `lang-switch`, `usc-theme-toggle`, and `tr-footer`). Include `#usc-bg` for the shared background and `#svgCanvas` when the animated emblem is required.
- Resource paths depend on page depth. Follow a neighboring page's relative stylesheet, script, and data paths. `boot.js` computes `SITE_ROOT` from its own script URL for shared assets.
- Keep page-specific content and rendering in that page's directory. Avoid changing shared scripts unless the feature needs a site-wide behavior change.

## Navigation

- The shared navigation menu is described in `asset/ui.json`; `js/layout.js` renders its top-level items and child links.
- Menu paths are generated from each item's `code`: a top-level page is `<code>/<code>.html`, and a child page is `<parent>/<child>/<child>.html`. Keep the directory and filename structure consistent with this convention when using the generated menu.
- Some pages, including the Philosophy landing page, have their own content links. Update the relevant page script and its JSON when adding a link there; the shared menu configuration is not a substitute for those links.
- Use paths relative to the actual HTML page for ordinary in-page navigation and verify them from that page's location.

## Themes and backgrounds

- `main.js` stores the theme in `localStorage` under `usc-theme` and sets `data-theme` on `<html>`. CSS theme variables are defined in `main.css` under `html[data-theme="dark"]` and `html[data-theme="light"]`.
- `js/bg.js` observes theme changes and chooses a background image using `img/manifest.json`. Dark images use `nNNN.webp`; light images use `dNNN.webp`, with three-digit numbering. Update the manifest ranges when adding images, and use the exact corresponding filenames.

## Languages and translations

- The site supports Russian, English, Spanish, and French on shared page URLs. Do not create per-language directory copies for ordinary translated pages.
- Shared UI translations (brand, menu, footer, theme labels) live in `asset/ui.json`; gateway and epigraph quotations live in `asset/quot.json`.
- Page translations are usually stored beside the page in one JSON array. Each record has an `id` and `ru`, `en`, `es`, and `fr` values. Follow the neighboring page's schema and fallback behavior.
- There is no universal HTML translation pass for every page. Page scripts map JSON IDs to elements and listen for `langChanged`. The `data-i18n` attribute is used only by pages whose own script explicitly implements it.
- Preserve language selection through the existing `usc-lang` local-storage key and set the document's `lang` and `data-lang` attributes as neighboring templates do.

## Responsive styling

- Shared desktop styles are in `main.css`; mobile navigation and header behavior are in `mble.css` (max-width 768px).
- Add page-specific responsive rules to that page's CSS only when the shared layout is insufficient. Reuse the existing breakpoints and responsive patterns such as flexible grids.

## Adding a standard page

1. Create the page directory and its HTML, page JavaScript, page JSON, and page CSS when page-specific styling is needed.
2. Base the HTML structure and shared includes on the nearest page at the same directory depth. Add the common chrome mount points, shared background, and emblem only when applicable.
3. Implement rendering and `langChanged` handling in the page script. Load the page JSON using a path that resolves from the page URL.
4. Add all visible page strings to the JSON in all four supported languages, using stable IDs and the schema of neighboring pages.
5. Add the page to `asset/ui.json` if it belongs in the shared generated menu. If it is linked from a section landing page, update that page's own link list and its translations (for Philosophy, `thry.js` and `thry.json`).
6. Verify direct navigation, relative resource and return links, all four languages, theme switching, background, and mobile layout.

## Exceptions

- Interactive games may have their own rendering, dependencies, layout, and localization implementation. Inspect the specific game before applying the standard-page assumptions.
- `game/klds/klds.html` is a self-contained game with inline CSS and JavaScript and does not use the standard shared page shell.
- `game/icsa/` and `game/smrs/` use the shared site shell but have game-specific scripts and assets; preserve their existing integration patterns.
- `primer.html` is a standalone page rather than a standard site page.
