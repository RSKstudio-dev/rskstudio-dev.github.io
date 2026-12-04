# Launch day checklist

Everything hidden before launch is marked in `src/site.html` with `<!-- LAUNCH: ... -->`.
Search for `LAUNCH:` and restore each block, then run `python3 tools/build.py`.

- itch.io: buy card, "Follow on itch.io" buttons, mobile-menu and footer icons.
- `RSK_ITCH_LIVE=true` so plugin cards link to their itch.io pages.
- Launcher browser demo button.
- Installation manual: nav links, Launcher box buttons, quick-start link, support row, footer icon; remove `noindex` in `manual.html`.
- "Where to get it" subtitle (original text kept in the LAUNCH comment) and remove the single-card centring rule.
- Text edited without a comment (put itch.io back if it is sold there):
  - Hero trust line: "Launching on Steam" -> "On sale on Steam and itch.io".
  - Quick start step 1: "from Steam or itch.io"; step 3: "or paste your itch.io download key".
  - License: "itch.io purchases are activated via your download key in the RSK Studio Launcher." and updates "or the original purchase page on rsk-studio.itch.io".
  - FAQ updates: "with an itch.io key, the Launcher tells you when there is a new version and installs it".
- Restore price and buy buttons; Steam forum card in Support.
- Home Launcher box: remove the `#launcher-box{display:none}` rule (marked LAUNCH).
- Press kit (DRAFT, not published): panel #tab-press in src/site.html, files in tools/drafts/press/. To publish: move tools/drafts/press back to /press, re-add 'press' to PAGES in build.py, remove the panels.pop line, restore the footer link.
