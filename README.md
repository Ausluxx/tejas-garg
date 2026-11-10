# Tejas Garg · portfolio V2

A static site: plain HTML, CSS and a little JavaScript. No framework, no packages to install, no server. It is published with GitHub Pages at `https://ausluxx.github.io/tejas-garg/`.

**This is its own project.** It has its own GitHub repository (`Ausluxx/tejas-garg`) and its own address. The original portfolio (`Ausluxx/tejasportfolio`, in the folder above this one) is a different project and is not changed by anything here.

## Look at it on your computer

You need Node (already installed). From this `v2` folder:

```bash
node tools/serve.mjs
```

Then open `http://127.0.0.1:4173/tejas-garg/` in a browser. Press Ctrl+C in the terminal to stop. The preview is only visible on this computer.

## What is where

```
v2/
  index.html, projects.html, 404.html     the built pages (do not edit by hand)
  work/                                   one built page per project
  assets/
    css/style.css                         all styling
    js/main.js                            all interaction
    img/                                  photos, made by tools/images.py
    projects/                             project screenshots
    resume/Tejas-Garg-Resume.pdf          the downloadable résumé
    fonts/, tg/, favicon.svg, og.jpg
  source/
    content/site.mjs                      every word on the homepage
    content/projects.mjs                  every project
    templates/                            the HTML around the words
    build.mjs                             turns content + templates into the pages
  tools/                                  preview, image and test scripts
  docs/                                   design notes, test report, screenshots (never published)
```

The rule: **edit the files in `source/` and `assets/`, then rebuild.** The `.html` files are output.

```bash
node source/build.mjs
```

## Change the words

Open `source/content/site.mjs`. Each section of the homepage is a block with plain text in quotes. Change the text, save, run `node source/build.mjs`, refresh the browser.

## Replace the résumé

1. Save the new PDF over `assets/resume/Tejas-Garg-Resume.pdf` (keep that exact file name).
2. Check that the PDF does not show anything you do not want public. The copy published here has had the phone number removed from its contact line; a new PDF from Google Docs will have it back unless you delete it there first.
3. If a number on the site changed (CGPA, a count), update it in `source/content/site.mjs` and rebuild.

## Add or change a project

Open `source/content/projects.mjs`. Each project is one block. To add one, copy a block, give it a new `slug` (this becomes the page address `work/<slug>.html`), and fill in the fields. Notes are at the top of the file.

- `group` decides which filter it appears under: `markets`, `valuation`, `product` or `building`.
- `building: true` marks it "in development".
- `results` should only hold numbers that come from the project's own output.
- To show a screenshot, put the image in `assets/projects/`, add it under `images`, then run `python tools/images.py` once so its size is recorded.
- To feature it on the homepage, add its slug to `work.featured` in `site.mjs`.

Then `node source/build.mjs`.

## Replace a photo

Photos are made from the originals in the `New things` folder (one level up). The originals are never changed.

1. Put the new original in `New things`.
2. Open `tools/images.py` and point the matching line at the new file name. Cut-out photos (transparent background) are marked `"cut"`.
3. Run:

```bash
python tools/images.py
```

```bash
node source/build.mjs
```

Update the photo's `alt` description in `site.mjs` if the picture changed.

## Test before publishing

```bash
node tools/qa.mjs
```

```bash
node tools/links.mjs --external
```

```bash
node tools/lighthouse.mjs
```

The first checks layout, contrast and behaviour at seven screen widths. The second checks every link. The third runs Google Lighthouse (it downloads itself the first time). The latest results are written up in `docs/TESTING-REPORT.md`.

## Publishing a change

This folder is a git repository connected to `github.com/Ausluxx/tejas-garg`. GitHub Pages serves whatever is on its `main` branch. After you have rebuilt and tested, from this folder:

```bash
git add -A
```

```bash
git status --short
```

Read that list. It should only show files you meant to change. The `docs/` folder is never included.

```bash
git commit -m "Describe the change"
```

```bash
git push
```

A normal push. Never `--force`. The site updates a minute or two later.

### Search engines

This copy carries a "do not index" tag, so search engines ignore it while the original portfolio is still the one people find. When you want this one found instead, open `source/content/site.mjs`, set `preview: false`, rebuild, commit and push.

### The original portfolio

Nothing here touches it. It stays at `https://ausluxx.github.io/tejasportfolio/` until you decide otherwise. If you ever want this site to take over that address, ask Claude to do the switch with you rather than doing it from notes: it is the one step with real risk.

## Rules this site keeps

- The words are Tejas's. Approved copy is not rewritten.
- No phone number anywhere on the site. The build stops if it finds one.
- No invented results. Projects still being built say so.
- Nothing from `New things/` is published except the specific photos listed in `tools/images.py`.
- The `docs/` folder (design notes, test reports, screenshots) stays on this computer.

## Credits

Type: Mona Sans (GitHub) and Caveat (Impallari Type), both SIL Open Font Licence, served from this site. Icon shapes from Lucide (ISC licence).
