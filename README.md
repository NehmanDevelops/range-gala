# Range End of Year Celebration

Single-page site for the Range Holiday Dinner & Awards Gala (Wed Dec 16, 2026, Fairmont Royal York, Canadian Ballroom).

Live site: https://range-gala.vercel.app (Vercel project `range-gala`, deploys on every push to main; GitHub Pages turned off 2026-11-13). `.vercelignore` keeps `site.html` and `tools/` from ever being uploaded.

## Working on it
```
git clone https://github.com/NehmanDevelops/range-gala.git
cd range-gala
node serve.js          # then open http://localhost:8130   (or just double-click index.html)
```
- **OPEN since 2026-12-15 (Marie): no password.** Publish changes with `node tools/open.js` (reads `site.html`), then commit `index.html`. Do not use `seal.js` unless the password should come back. The paragraph below describes the old password mode.
- **The site is password protected.** `index.html` is only an encrypted shell (AES-256-GCM, key from the password via PBKDF2); the readable page is `site.html`, which is git-ignored and never committed. Password: ask Nehman / Dany (it is not stored in this repo).
  - Edit: `SEAL_PASSWORD=... node tools/unseal.js` (writes `site.html`), change `site.html`, preview it with `node serve.js` at http://localhost:8130/site.html, then `SEAL_PASSWORD=... node tools/seal.js` and commit `index.html`.
  - Visitors type the password once per browser tab; a wrong password shows an error and nothing else.
- Everything editable lives in the `CONFIG` block at the top of the script in `site.html` (date/times, venue, logos, program, awards, menu, tables). Search for `[TO CONFIRM` to find placeholders still waiting on real info.
- Logos (Range, Ensemble, Kensington, Travel Edge, in Dany's order) are in `assets/logo-*.png`, cut from the invite's logo strip. Event details come from Michelle Singh's invite email (forwarded by Dany 2026-11-10).
- "Find Your Table" opens by itself Wed Dec 9, 00:00 ET (Marie 2026-12-02). Load the real list into `CONFIG.seating`; with no list guests see "your table number will be posted here soon". Dinner Menu section and floor-plan images were removed the same day (see git history to restore).
- Publish: seal, then commit `index.html` and push (Vercel redeploys in seconds).
- Needs no build step and no dependencies.
