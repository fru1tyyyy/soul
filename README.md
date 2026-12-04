# Yu Been – Game Portfolio

A two-page SvelteKit site: **Home** and **Games**.

## Run it

```bash
npm install
npm run dev
```

Open the link Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

The finished static site goes into `build/`.

## Where to edit things

| What | File |
| --- | --- |
| Home: question cards, hobbies, gym routine | `src/routes/+page.svelte` (top of the file) |
| Games list and Steam link | `src/routes/games/+page.svelte` |
| Game cover drawings | `src/lib/art.js` |
| Colours and shared styles | `src/app.css` |
| Profile picture | `static/avatar.png` |

Search for `TODO` to find the Steam link that still needs your real profile URL.

## Put it on GitHub Pages

**As its own repo (for example `fru1tyyyy.github.io/game-portfolio`):**

1. Build with the repo name as the base path:
   - PowerShell: `$env:BASE_PATH="/game-portfolio"; npm run build`
   - macOS/Linux: `BASE_PATH=/game-portfolio npm run build`
2. Push the contents of `build/` to a `gh-pages` branch (or use a GitHub Action), then turn on Pages for that branch.

**As your main site (`fru1tyyyy.github.io`):** run `npm run build` with no base path and publish `build/`.

`static/.nojekyll` is included so GitHub Pages serves the `_app` folder correctly.
