# zhigangyang.github.io

Personal academic homepage of **Zhigang Yang (杨志刚)** — Ph.D. candidate at the School of
Artificial Intelligence, Optics and Electronics (iOPEN), Northwestern Polytechnical University.

Hand-written HTML, CSS and JavaScript. No build step, no frameworks, no webfonts, no trackers.

## Structure

```
index.html              all content, single page with anchored sections
assets/css/style.css    design tokens (light + dark), layout, motion, print styles
assets/js/main.js       theme toggle, scroll progress, scroll-spy, headline rotator,
                        count-up statistics, reveal animations, photo tilt, card spotlight,
                        publication filters
assets/img/portrait.jpg portrait photo, 3:4 (replace with your own)
assets/img/social.jpg   square crop used for social previews (og:image)
.nojekyll               tells GitHub Pages to serve files as-is
```

## Publish

GitHub Pages serves this repo from the `main` branch, root folder:

1. Repository → **Settings → Pages**
2. Source: **Deploy from a branch** → Branch `main` / `/ (root)` → Save
3. The site appears at the URL shown in that panel after ~1 minute.

## Editing the content

Everything is in `index.html`, in reading order:

| Section | What to edit |
| --- | --- |
| Hero | `h1`, `.lede`, `.facts` (paper / citation counts), buttons, photo + nameplate |
| About | `.prose` paragraphs, `.chips` research interests, honors list |
| Research | the four `.card` blocks |
| Publications | one `<li class="pub">` per paper; `data-tags` drives the filter chips |
| Patents | `<li>` items inside `.patents` |
| Background | `.tl-item` timeline entries, project and toolbox panels |
| Contact | `.contact-card` list |

Publication filters are driven by `data-tags`: `first` (first author), `review` (under review),
`esi` (ESI highly cited), `co` (co-author). A paper can carry several tags. The numbers inside
the filter chips are written by hand — update them when you add or remove a paper.

## Things worth personalising

- **Google Scholar link** — currently points to an author search. Replace both occurrences
  (hero button and the publication footer) with your profile URL.
- **Portrait** — replace `assets/img/portrait.jpg` with a 3:4 photo (600×800 or larger) and
  `assets/img/social.jpg` with a square 400×400 crop.
- **CV** — drop `assets/cv.pdf` and add a "CV" button next to `Email` / `GitHub` / `Scholar`.
- **Statistics** — update the four `data-count` values in `.facts` and the sentence under
  "Selected papers".

## Preview locally

Open `index.html` in a browser — that is all. Or serve the folder:

```bash
python -m http.server 8000
```

## Notes

- Dark mode follows the OS preference and remembers the user's choice in `localStorage`.
- All motion (aurora background, ring, photo tilt, counters, reveal) is disabled automatically
  under `prefers-reduced-motion`.
- The page is print-friendly (Ctrl/⌘ + P gives a clean CV-like sheet).
- Zero external requests: fonts are system stacks, icons are inline SVG, no analytics.
