# Mostafa Elsayaad portfolio

Live at https://mostafaelsayaad-creative.github.io/portfolio/

- `index.html`, `css/site3.css`, `js/data.js`, `js/app2.js`, `js/viewfinder.js`: the main site (film production and AI direction). When a published CSS or JS file changes, raise its `?v=` number in `index.html`.
- The design before December 2026 is kept in the git history at commit `e9a4c78` (`index.html`, `css/site.css`, `js/app.js`).
- `lab.html`, `lab-a.html` to `lab-c.html`, `css/lab-*.css`, `js/lab.js`: earlier design proposals, not linked from the site.
- `ai/`: the AI studio site, kept as its own page at `/portfolio/ai/`.
- `media/`: web-sized videos (`v/`), posters (`p/`), photos (`i/`, thumbnails in `t/`), covers (`c/`) and the two hero reels (`reel/`).
- `tools/build_data.py`: scans `media/` and `ai/` and rewrites `js/data.js`. Project names, categories and credits are edited at the top of that file.

To add a film: drop the mp4 in `media/v/<project number>/`, add a poster jpg with the same name in `media/p/<project number>/`, then run `python3 tools/build_data.py`.

## AI portfolio pages (`/ai/`)
- `ai/index.html`: the current live AI site.
- `ai/new.html` + `ai/x/`: new design preview (yellow, black and paper grounds; films play inside the profile portrait). Not linked, noindex.
- `ai/city.html` + `ai/city/`: DRAFT kept for later, a walkable 3D street. Source in `tools/city`. Not linked, noindex.
