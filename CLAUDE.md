# Working in this repository

The deployed site is the static directory `2026-05-22/ui` (Vercel project root).
Three kinds of files in it are **generated**. Edit their sources and rebuild;
do not edit the generated files by hand.

| Generated file | Source | Rebuild (run from `2026-05-22/`) |
|---|---|---|
| `ui/**/*.html` | `site/pages/` (one file per page) and `site/partials/` (shared pieces) | `python3 tools/build_pages.py` |
| `ui/assets/css/styles.css` | `ui/assets/css/styles.src.css` and `ui/assets/css/sections/` | `python3 tools/build_css.py` |
| `ui/assets/js/script.js` | `site/js/script/` (one file per area, joined in name order) | `python3 tools/build_js.py` |

All three scripts take `--check`, which exits 1 when a generated file is stale.
Nothing runs them on deploy, so commit the regenerated output with the source.

## Pages

A page source pulls in a shared piece with a line like
`<!--@include nav-inner active="/about"-->`. See the docstring of
`tools/build_pages.py` for the rules. Source files use LF line endings.

The navigation is the same partial on every page. It is what shows without
JavaScript; with JavaScript, `ui/assets/js/navigation.js` replaces the links
with its own grouped menu, so a new page must be added to the list there too.

The right-click menu and the floating scroll buttons are not in the HTML.
`ui/assets/js/script.js` creates them (`ensureContextMenu`, `ensureScrollActions`).

## JavaScript

`script.js` is the files in `site/js/script/` joined as they are, so they share
one scope: a name declared at the top level of one file is visible in every
file after it. `15-elements.js` holds the element references and shared state,
and `80-init.js` runs the setup functions and attaches the page-wide listeners.
A new feature gets its own file, numbered to sit before `80-init.js`, and a
call there. The other files in `ui/assets/js/` are edited directly.

Translated text is in `ui/assets/js/translations.ko.js` and `translations.en.js`,
which hold the same keys: add a key to both. A page loads only the file for its
language. The theme script in `site/partials/theme-init.html` picks it and writes
the `<script defer>` tag, so it runs before `script.js`; `setLanguage` fetches the
other file when the language is switched.

## Design tokens

`ui/assets/css/sections/02-tokens.css` names the colours, spacing, type sizes,
weights and line heights. New and rewritten CSS uses those (`var(--space-4)`,
`var(--text-sm)`, `var(--color-line)`) instead of raw values. Corner radii are
`--radius-sm/md/lg`, set in `80-minimal.css`.

Display assistance (Settings, Accessibility) makes body-size text larger through
`--assist-step` (0, 1px or 2px). The `--text-xs` to `--text-xl` tokens include it.
A fixed size from 10px to 17px is written `calc(13px + var(--assist-step))`.

Shared components have one file each, after the minimal layer: `82-buttons.css`
(the shape of every action button), `84-surfaces.css` (cards),
`86-headings.css` (the three heading sizes below the page title) and
`88-layers.css` (dialogs, menus and popovers). A new button, card, heading or
dialog is added to the selector list there, not styled on its own.

A page's own layout goes in a file between those. The home page, the portal
and the about, bio, creator, trust, FAQ, community, feedback, status,
updates, activity, discover, security, privacy, terms, license,
accessibility, brand, search, settings and sitemap pages share one, `87-editorial.css`.

Dialogs are created by JavaScript and stay hidden until opened, so a page-level
check does not see them. Check a dialog change with the dialog open.

## Cache version

CSS and JS URLs carry `?v=20261022-<tag>` and `ui/sw.js` has a matching
`CACHE_NAME`. When CSS or JS changes, replace the tag everywhere, including
`site/`, then rebuild the pages (and the script, if a source in `site/js/` changed):

    grep -rl '20261022-<old>' ui site --include=*.html --include=*.css --include=*.js --include=*.json \
      | xargs sed -i 's/20261022-<old>/20261022-<new>/g'

## Inline scripts

`ui/vercel.json` sets a Content-Security-Policy with a hash for every inline
script. Changing an inline script (the theme script in `site/partials/theme-init.html`
or a page's own copy) means updating the matching `sha256-` value there.
