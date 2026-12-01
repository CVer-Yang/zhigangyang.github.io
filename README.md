# zhigangyang.github.io

Personal academic homepage of **Zhigang Yang (杨志刚)** — Ph.D. candidate at the School of
Artificial Intelligence, Optics and Electronics (iOPEN), Northwestern Polytechnical University.

Hand-written HTML, CSS and JavaScript. No build step, no frameworks, no webfonts, no trackers.

## Structure

```
index.html              all content lives here (single page, anchored sections)
assets/css/style.css    design tokens (light + dark), layout, print styles
assets/js/main.js       theme toggle, scroll progress, scroll-spy, publication filter
assets/img/avatar.jpg   portrait (replace with your own photo)
.nojekyll               tells GitHub Pages to serve files as-is
```

## Publish (already done)

GitHub Pages serves this repo from the `main` branch, root folder:

1. Repository → **Settings → Pages**
2. Source: **Deploy from a branch** → Branch `main` / `/ (root)` → Save
3. The site appears at the URL shown in that panel after ~1 minute.

## Editing the content

Everything is in `index.html`, in reading order:

| Section | What to edit |
| --- | --- |
| Hero | `<h1>`, `.lede`, `.facts` (paper / citation counts), buttons |
| About | `.prose` paragraphs, `.chips` research interests, honors list |
| Research | four `.card` blocks |
| Publications | one `<li class="pub">` per paper; `data-tags` controls the filter chips |
| Patents | `<li>` items inside `.patents` |
| Education | `.tl-item` timeline entries |
| Contact | `.contact-card` list |

Publication filters are driven by `data-tags`: `first` (first author), `review` (under review),
`esi` (ESI highly cited), `co` (co-author). A paper can carry several tags.

## Things worth personalising

- **Google Scholar link** — currently points to an author search. Replace both occurrences
  (`hero` button and the publication footer) with your profile URL once it exists.
- **Avatar** — drop a square photo at `assets/img/avatar.jpg` (400×400 or larger).
- **CV** — add `assets/cv.pdf` if you want a "CV" button; then add the link next to the hero buttons.
- **Statistics** — update the four numbers in `.facts` and the sentence under "Selected papers".

## Preview locally

Open `index.html` in a browser — that is all. Or serve the folder:

```bash
python -m http.server 8000
```

## Notes

- Dark mode follows the OS preference and remembers the user's choice in `localStorage`.
- The page respects `prefers-reduced-motion` and is print-friendly (Ctrl/⌘ + P → clean CV page).
- Content is bilingual where it matters: English for the narrative, Chinese for names,
  affiliations and publication details.
