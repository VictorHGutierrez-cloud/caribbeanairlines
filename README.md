# Caribbean Airlines — Factorial business case

Landing page and slide deck for the 10 December 2026 session.

Source: `Design/Caribbean_Airlines__Business_Diagnosis__Process_Mapping.pdf`.

Hours on the cost slide are the discovery estimates (270 in the scenario used on the call, range 193–276). Seat count and contract price are not in that document, so they are not on the site.

## Publish on GitHub Pages, without Actions

1. Repo: `https://github.com/VictorHGutierrez-cloud/caribbeanairlines.git`
2. Push this folder to `main`. Include the `docs/` folder. That folder is the built site.
3. In the repo: **Settings → Pages → Deploy from a branch**.
4. Branch: `main`. Folder: `/docs`. Save.
5. Leave GitHub Actions off. There is no workflow in this repo.

Live URL: `https://victorhgutierrez-cloud.github.io/caribbeanairlines/`

The deck is at `/proposta`. An alternate editorial deck is at `/v2` (link on the landing CTA).

If you change copy, run `npm run build` again and push `docs/` with the source. Pages serves `docs/`, not the Vite project.

## Local

```bash
npm install
npm run dev
# http://localhost:8080/caribbeanairlines/
npm run build
```
