# Thomas Moody — Open Project Journal

Source for [thomasmoody.dev](https://thomasmoody.dev): working notes from three ongoing projects — FTC robotics, shelving-robot research, and Parkoo (a free theme-park trip planner plus the forecasting research behind it). Not a highlight reel: each page documents what was tried, what failed, and what the data said.

## Structure

```
index.html        Homepage — three project cards + open materials
ftc.html          FTC: design notes in collapsible sections + dated journal
research.html     Robotics research: full proposal (section by section) + journal
parkoo.html       Parkoo: app story, paper sections, figures + journal
styles.css        Shared stylesheet (dark grid banner, light reader body)
logs/
  ftc.md          FTC season journal (rendered inline on ftc.html)
  research.md     Shelving research log (rendered inline on research.html)
  parkoo.md       Parkoo build & research log (rendered inline on parkoo.html)
assets/
  paper/          Forecasting paper PDF
  figures/        Paper figures (Q2–Q6, coverage)
  parkoo/         App screenshots
```

Each project page fetches its markdown log and renders it with marked.js, so journal updates never require touching HTML.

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

## Previewing locally

The journal sections load markdown with `fetch`, which browsers block for `file://` URLs. Preview with:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Note on source materials

The `.docx` application materials in this folder are **gitignored on purpose** — they contain private application content and must never be pushed to the public repo.
