# Thomas Moody — Personal Website

A portfolio + open project journal. The front page (`index.html`) is the polished story; each project links to a journal that grows over time without touching the design.

## Structure

```
index.html        Main page (design + content)
journal.html      Journal viewer — renders the markdown logs below
logs/
  ftc.md          FTC season journal (Horizon, Overcharged, mentoring 7100)
  research.md     Shelving-robot research log
  parkoo.md       Parkoo build & research log
assets/           Put real photos/screenshots here
```

## How to add a journal entry

1. Open the right file in `logs/` (e.g. `logs/research.md`).
2. Add a new section **at the top**, newest first:

   ```markdown
   ## December 2026

   ### Analyzed the first force curves

   What happened, what it means, what's next.
   ```

3. Commit and push — GitHub Pages redeploys automatically:

   ```bash
   git add logs/ && git commit -m "Journal: December research update" && git push
   ```

Formatting: `##` = date, `###` = entry title, normal markdown below (lists, links, `![caption](assets/photo.jpg)` for images).

## Replacing placeholder images

All images are currently placeholders (picsum.photos). Drop real photos into `assets/` and update the `<img src="...">` paths in `index.html`. The captions marked "replace with real photo" show where.

## Still TODO (placeholders on purpose)

- Real email address in the Contact section (`thomas@placeholder.com`)
- GitHub/LinkedIn links if wanted
- Family sites section (three "coming soon" cards)
- Real photos: robot, pit, bench, end effector, Parkoo screenshots, profile photo

## Previewing locally

The journal page loads markdown with `fetch`, which browsers block for `file://` URLs. Preview with:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Note on source materials

The `.docx` application materials in this folder are **gitignored on purpose** — they contain private application content and must never be pushed to the public repo.
