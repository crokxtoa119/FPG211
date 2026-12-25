# Working in this repository

The deployed site is the static directory `2026-05-22/ui` (Vercel project root).
Two kinds of files in it are **generated**. Edit their sources and rebuild;
do not edit the generated files by hand.

| Generated file | Source | Rebuild (run from `2026-05-22/`) |
|---|---|---|
| `ui/**/*.html` | `site/pages/` (one file per page) and `site/partials/` (shared pieces) | `python3 tools/build_pages.py` |
| `ui/assets/css/styles.css` | `ui/assets/css/styles.src.css` and `ui/assets/css/sections/` | `python3 tools/build_css.py` |

Both scripts take `--check`, which exits 1 when a generated file is stale.
Nothing runs them on deploy, so commit the regenerated output with the source.

## Pages

A page source pulls in a shared piece with a line like
`<!--@include nav-inner active="/about"-->`. See the docstring of
`tools/build_pages.py` for the rules. Source files use LF line endings.

Some pages still carry their own copy of a piece (for example an older
variant of the navigation or the theme script) instead of the include. Those
are being moved onto the shared partials one variant at a time.

## Cache version

CSS and JS URLs carry `?v=20261022-<tag>` and `ui/sw.js` has a matching
`CACHE_NAME`. When CSS or JS changes, replace the tag everywhere, including
`site/`, then rebuild the pages:

    grep -rl '20261022-<old>' ui site --include=*.html --include=*.css --include=*.js --include=*.json \
      | xargs sed -i 's/20261022-<old>/20261022-<new>/g'

## Inline scripts

`ui/vercel.json` sets a Content-Security-Policy with a hash for every inline
script. Changing an inline script (the theme script in `site/partials/theme-init.html`
or a page's own copy) means updating the matching `sha256-` value there.
