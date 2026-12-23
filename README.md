# Mostafa Elsayaad portfolio

Live at https://mostafaelsayaad-creative.github.io/portfolio/

- `index.html`, `css/site3.css`, `js/data.js`, `js/app2.js`, `js/viewfinder.js`: the main site (film production and AI direction). When a published CSS or JS file changes, raise its `?v=` number in `index.html`.
- The design before December 2026 is kept in the git history at commit `e9a4c78` (`index.html`, `css/site.css`, `js/app.js`).
- `lab.html`, `lab-a.html` to `lab-c.html`, `css/lab-*.css`, `js/lab.js`: earlier design proposals, not linked from the site.
- `ai/`: the AI studio site, kept as its own page at `/portfolio/ai/`.
- `media/`: web-sized videos (`v/`), posters (`p/`), photos (`i/`, thumbnails in `t/`), covers (`c/`) and the two hero reels (`reel/`).
- `media/film/`: Mostafa's own film (section `#film` on the main site, first film on the AI site's opening screen; preview for the AI site in `ai/x/c/myfilm.mp4`). It is not in `js/data.js`; its entry is in `js/app2.js` and `ai/x/data.js` (`MINE`).
- `tools/build_data.py`: scans `media/` and `ai/` and rewrites `js/data.js`. Project names, categories and credits are edited at the top of that file.

To add a film: drop the mp4 in `media/v/<project number>/`, add a poster jpg with the same name in `media/p/<project number>/`, then run `python3 tools/build_data.py`.

## AI portfolio pages (`/ai/`)
- `ai/index.html` + `ai/x/`: the live AI site (yellow, black and paper grounds; films play inside the profile portrait). All text and project data are in `ai/x/data.js`.
- `ai/new.html`: redirects to `/ai/` (it was the preview address).
- The previous dark design is in git history: `git show 82b7a94:ai/index.html`.
- `ai/city.html` + `ai/city/`: DRAFT kept for later, a walkable 3D street. Source in `tools/city`. Not linked, noindex.
