

## Editing the site

The site is generated. Every section lives in `src/site.html` (one `.tab-panel` per page).
After editing it, run:

    python3 tools/build.py

This writes one page per section (`/`, `/plugins/`, `/race-drift/`, `/plugins/quick-start/`,
`/plugins/compatibility/`, `/plugins/versions/`, `/license/`, `/faq/`, `/support/`), plus
`assets/site.css`, `assets/site.js`, `sitemap.xml` and `robots.txt`. Do not edit the generated pages.
