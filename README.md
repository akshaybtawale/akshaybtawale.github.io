# Akshay Babasaheb Tawale — Research Portfolio Guide

Live website: **https://akshaybtawale.github.io/**

This README is a plain-English owner's manual for this website. You do **not** need a coding background to update your text, CV, papers, photos, or dates. Almost every change can be made right in your web browser on GitHub using the **pencil (Edit) icon**, and GitHub automatically rebuilds and publishes the site for you in about 1–2 minutes.

> **The One-Sentence Rule:** Around 90% of updates only touch **two places**:
> 1. **`src/data/portfolio.ts`** — all your text, dates, links, publications, project cards, timeline milestones, and photo captions.
> 2. **`public/assets/aistudio/`** — your actual CV PDF file and photos.

---

## 1. Website Folder Tree (What Every File Does)

```text
akshaybtawale.github.io/
├── README.md                          # This guide (safe to edit anytime)
├── index.html                         # Browser tab title, search description & favicon link
│
├── public/                            # Static files copied straight onto the live website
│   ├── favicon.svg                    # Small "AT" forest-green icon shown in browser tabs
│   ├── robots.txt                     # Tells search engines they can index the site
│   ├── sitemap.xml                    # Map of your site URL for Google Search
│   ├── googleb3a4b42a1feef7e8.html    # Google Search Console verification file (LEAVE ALONE)
│   └── assets/
│       └── aistudio/                  # Your CV PDF + all photos (portrait, lab, field, conferences)
│           ├── Akshay_B_Tawale_CV.pdf
│           ├── IMG_2877_Copy_Copy_b6ed580e.jpg   # Full portrait (used for link/social previews)
│           ├── *.webp                            # Full-size photos (loaded only when opened)
│           └── thumbs/                           # Lightweight preview versions & 640px portrait
│
├── src/
│   ├── main.tsx                       # Starts the website & adds image right-click/drag protection
│   ├── App.tsx                        # Main page order (stacks each section top to bottom)
│   ├── index.css                      # Colors (light & dark mode), fonts, and subtle animations
│   │
│   ├── data/
│   │   ├── portfolio.ts               # ★ MAIN EDIT FILE: almost all text, links, papers & dates
│   │   └── scholarMetrics.json        # ★ AUTO-UPDATED every Monday by GitHub Actions (do not edit)
│   │
│   ├── components/                    # Each visual section of the page
│   │   ├── Navbar.tsx                 # Sticky top bar (name, 5 nav links, theme switch, Preview CV)
│   │   ├── Hero.tsx                   # Top intro section (name, tagline, links, portrait photo)
│   │   ├── HerbariumWatermark.tsx     # Delicate botanical line drawing behind your portrait
│   │   ├── AboutSection.tsx           # "About" bio & quick academic profile highlights
│   │   ├── ResearchThemes.tsx         # Project Stories (2 featured PhD cards + 1 Master's row)
│   │   ├── RootAnatomyPlayground.tsx  # Interactive cross-section microscope plate (N1–N4 roots)
│   │   ├── PublicationsSection.tsx    # Filterable publications list, BibTeX copy & metrics bar
│   │   ├── AcademicSection.tsx        # Chronological Timeline with scrolling growing primary root
│   │   ├── LabPhotoBunch.tsx          # Filterable Lab, Greenhouse & Fieldwork photo gallery
│   │   ├── Footer.tsx                 # Contact section, Copy Email, LinkedIn, Last Updated date
│   │   ├── CvPreviewModal.tsx         # Pop-up PDF viewer (includes Download & Open tab buttons)
│   │   └── Toast.tsx                  # Small confirmation message (e.g. "Email copied")
│   │
│   └── utils/                         # Small helper tools behind the scenes
│       ├── academicSync.ts            # Reads src/data/scholarMetrics.json for the page
│       ├── clipboard.ts               # Powers the "Copy Email" and "Copy BibTeX" buttons
│       └── useModalFocus.ts           # Keyboard/Escape accessibility for pop-up modals
│
├── scripts/
│   └── sync-orcid.mjs                 # Weekly script that fetches OpenAlex metrics & checks ORCID
│
├── .github/
│   └── workflows/
│       ├── deploy.yml                 # Auto-builds & publishes the site whenever you save to main
│       └── sync-publications.yml      # Runs every Monday at 06:00 UTC to refresh metrics & check ORCID
│
└── (Technical config files — usually leave alone)
    ├── package.json / package-lock.json / bun.lock
    ├── tsconfig.json
    ├── vite.config.ts
    ├── metadata.json
    └── .gitignore
```

---

## 2. How the Page Flows (Top to Bottom)

`src/App.tsx` renders the sections in this exact order:

1. **Sticky Top Bar** (`Navbar.tsx`) — Name, section links, light/dark mode switch, **Preview CV** button.
2. **Hero** (`Hero.tsx`) — Role, IPK Gatersleben & university link, your name, tagline, **View Publications**, profile links, portrait photo.
3. **About** (`AboutSection.tsx`) — Your bio, supervisors, lab/institute links, and citation metrics overview.
4. **Project Stories** (`ResearchThemes.tsx`) — 2 featured PhD cards + 1 Master's spike project row.
5. **Interactive Plate** (`RootAnatomyPlayground.tsx`) — Clickable N1–N4 cereal root anatomy schematic (starts collapsed on phones).
6. **Publications** (`PublicationsSection.tsx`) — Filterable by *All / Peer-reviewed / Submitted / Preprints*, auto-synced citation counts, and BibTeX copy button.
7. **Timeline & Snapshots** (`AcademicSection.tsx` + `LabPhotoBunch.tsx`) — Chronological timeline shaped as a growing primary root (2019 at the top → PhD root-hair zone → 2026 conferences → dashed Sep 2027 future lateral), 1-line **Toolkit** summary, and filterable lab/field photos.
8. **Contact & Footer** (`Footer.tsx`) — Email button, Copy Email, Preview CV, Message on LinkedIn, institute address, copyright + **Last updated** date, and Back to top.

---

## 3. How to Make Edits Right on GitHub (No Coding Setup Needed)

1. Open your repository on GitHub (`https://github.com/akshaybtawale/akshaybtawale.github.io`).
2. Navigate to the file you want to edit (for example, `src/data/portfolio.ts`).
3. Click the **pencil icon** (*Edit this file*) in the top-right corner of the file view.
4. Make your text edit carefully (see Section 4 below for exact examples).
5. Click the green **Commit changes…** button → write a short note like *"Update CV to January 2027"* → click **Commit changes**.
6. Wait **1–2 minutes**. Click the **Actions** tab at the top of GitHub to watch the green checkmark appear — your live site is then updated automatically.

> **Golden Formatting Rules when editing `.ts` files:**
> - Keep text inside matching quotes: `'like this'`. If your sentence contains an apostrophe (`'`), put a backslash before it (`\'`) or wrap the text in double quotes (`"like this's"`).
> - Do **not** delete commas (`,`), curly braces (`{ }`), or square brackets (`[ ]`) at the ends of lines.
> - Only edit the text **after** the colon (`:`), not the label word before it.

---

## 4. Common Edit Recipes

### A. Update the "Last updated" dates
The website intentionally tracks **three separate dates** so an automatic weekly metrics sync never makes your CV or site look freshly rewritten:

| Date shown on site | Where it lives | How it updates |
|---|---|---|
| Footer (`Last updated December 2026`) | `SITE_LAST_UPDATED` at line 2 of `src/data/portfolio.ts` | You edit it when you revise the site |
| CV Preview modal (`Updated December 2026`) | `CV_LAST_UPDATED` at line 3 of `src/data/portfolio.ts` | You edit it when you upload a new PDF |
| Publications metrics bar (`Updated 2026-12-21`) | `updatedAt` in `src/data/scholarMetrics.json` | Updated **automatically** every Monday |

---

### B. Replace your CV PDF
1. Go to `public/assets/aistudio/` on GitHub.
2. Click **Add file → Upload files**.
3. Upload your new PDF named **exactly** `Akshay_B_Tawale_CV.pdf` (GitHub will replace the old one automatically).
4. Open `src/data/portfolio.ts` and update line 3:
   ```ts
   export const CV_LAST_UPDATED = 'January 2027';
   ```
5. Commit both changes. Both the **Preview CV** viewer and the **Download** button inside it will use your new PDF.

---

### C. Update your bio, tagline, email, or external links
Open `src/data/portfolio.ts` and look for `export const profile = { ... }`:
- `role`, `tagline`, `postdocNote`, `email`, `address`
- `links` — Google Scholar, ORCID, ResearchGate, LinkedIn, GitHub
- `externalLinks` — IPK Gatersleben, Root Development Lab, IISER Tirupati, and supervisor Google Scholar URLs

---

### D. Add a new publication (or promote a preprint to peer-reviewed)
Open `src/data/portfolio.ts` and find `export const publications: Publication[] = [`.

- **When a preprint gets accepted/published:** Find that paper in the list and update `category` (`'preprint'` → `'peer-reviewed'`), `statusLabel`, `year`, `venue`, `volumePages`, `doi`, and `bibtex`.
- **To add a brand-new paper:** Copy an entire `{ ... },` block from the list, paste it at the top of the list (right after `[`), and replace the details:

```ts
  {
    id: 'short-unique-name-2027',
    category: 'peer-reviewed', // 'peer-reviewed' | 'submitted' | 'preprint'
    statusLabel: 'Peer-Reviewed',
    roleLabel: 'First author', // optional
    authors: [
      { name: 'Akshay Babasaheb Tawale', isSelf: true },
      { name: 'Coauthor Name' },
    ],
    year: '2027',
    title: 'Your full paper title here',
    venue: 'Journal Name',
    volumePages: 'Vol(Issue), pp. 1–12', // optional
    doi: '10.xxxx/xxxxx', // optional — enables DOI link & citation sync
    themeIds: ['anatomy-gwas'], // connects to project story themes
    bibtex: `@article{tawale2027,
  title={Your full paper title here},
  author={Tawale, Akshay Babasaheb and Name, Coauthor},
  journal={Journal Name},
  year={2027}
}`,
  },
```

---

### E. Replace a Project Story drawing with a real paper figure
The project cards in `src/components/ResearchThemes.tsx` are already set up to display a real image whenever you supply one:

1. Upload your figure image (ideally compressed `.webp` or `.png`, under ~400 KB) into `public/assets/aistudio/`.
2. Open `src/data/portfolio.ts` and find that card inside `projectStories`.
3. Add these three lines inside that card's `{ ... }` block:
   ```ts
   figureUrl: `${import.meta.env.BASE_URL}assets/aistudio/your_figure_name.webp`,
   figureAlt: 'Short description of what the figure shows for screen readers',
   figureCredit: 'Adapted from Tawale et al. (2026), Fig. 2',
   ```
   As soon as `figureUrl` is present, the real figure automatically replaces the placeholder schematic.

---

### F. Add a Timeline milestone
Open `src/data/portfolio.ts` and find `export const timelineItems: TimelineEntry[] = [`.

> **Important biological order:** The timeline grows like a real primary root from **oldest at the top (root base)** down to **present near the bottom (active root-hair zone)**, with **future planned milestones at the very end** (`upcoming: true`, shown as a dashed lateral root). Keep new milestones in **chronological order**.

Copy an existing `{ ... },` entry and edit:
- `id`: short unique ID (e.g. `'postdoc-2027'`)
- `date`: e.g. `'Oct 2027'`
- `category`: `'roles'` | `'conferences'` | `'honors'` (controls the filter tabs)
- `kindLabel`: short label shown next to the date (e.g. `'Conference'`, `'Award'`, `'Position'`)
- `title`, `place`, optional `detail`
- Optional links: `titleUrl`, `placeUrl`, `detailUrl`
- Optional `upcoming: true` (only for future events after the growing root tip)
- Optional `photos`: array of `{ url, label, caption, objectPosition }`

---

### G. Add or replace photos (Portrait or Lab/Field Snapshots)
1. Resize/compress your image first so the site stays fast on phones (recommended: max width `1600px`, saved as `.webp` under ~300–500 KB).
2. Upload it into `public/assets/aistudio/`.
3. **For gallery snapshots:** Add an item to `labPhotoBunch` near the bottom of `src/data/portfolio.ts`:
   ```ts
   {
     id: 'unique-photo-id',
     url: `${import.meta.env.BASE_URL}assets/aistudio/your_photo.webp`,
     category: 'lab', // 'lab' (Lab & Greenhouse) or 'field' (Fieldwork)
     categoryLabel: 'Lab & Greenhouse', // or 'Fieldwork'
     title: 'Short caption title',
     caption: 'One-sentence description shown when opened full size.',
     aspect: 'landscape', // 'portrait' | 'landscape' | 'wide'
     objectPosition: 'center', // 'top' | 'upper' | 'center'
   },
   ```
4. **For your portrait photo:** Update `PROFILE_PHOTO_URL` on line 5 of `src/data/portfolio.ts`.

---

### H. Update your Toolkit line
Open `src/data/portfolio.ts` and edit `toolkitSummary` (near line 535). Each quoted phrase appears separated by a `·` dot below the timeline.

---

### I. Adjust colors or fonts
Open `src/index.css` and look inside `@theme { ... }`:
- Light background: `--color-alabaster: #FAF9F5;`
- Primary green accent: `--color-forest: #1F4E3D;`
- Light-mode wheat gold (accessible contrast): `--color-wheat: #825A12;`
- Dark-mode wheat gold: `--color-wheat-light: #E2B85E;`
- Dark-mode deep botanical backgrounds: `--color-botanical-950` through `--color-botanical-700`
- Fonts are self-hosted via `@fontsource-variable/*` packages: **Fraunces** (serif headings), **Plus Jakarta Sans** (body), **JetBrains Mono** (dates & small labels).

---

### J. Update browser tab title or Google search preview
Edit `index.html`:
- `<title>...</title>` — text on the browser tab.
- `<meta name="description" ...>` and `og:title` / `og:description` — snippet shown on Google and when sharing the link on LinkedIn or email.

---

## 5. How Automatic Updates Work (GitHub Actions)

You have two built-in robots in `.github/workflows/`:

1. **`deploy.yml` (Deploy Portfolio to GitHub Pages)**
   - Runs automatically every time you save/commit to `main`.
   - Builds the site and publishes it to `https://akshaybtawale.github.io/`.
2. **`sync-publications.yml` (Sync ORCID & Citation Metrics)**
   - Runs automatically every **Monday at 06:00 UTC** (you can also trigger it manually from **Actions → Sync ORCID & Citation Metrics → Run workflow**).
   - Fetches updated citation counts, h-index, and i10-index from OpenAlex and saves them to `src/data/scholarMetrics.json`.
   - Checks your ORCID profile for any new papers not yet listed in `src/data/portfolio.ts`. If it finds one, it opens a **GitHub Issue** labeled **`orcid-review`** with instructions and the DOI.
     - Add the paper to `src/data/portfolio.ts` if it belongs on your site, or simply close the issue if you want to ignore it (future weekly runs won't re-open it).

---

## 6. If Something Goes Wrong

- **Site didn't update after editing:** Open the **Actions** tab on GitHub and click the latest workflow run.
  - Yellow spinning dot = still building (wait 1–2 minutes).
  - Green checkmark = live! Hard-refresh your browser (`Ctrl+Shift+R` or `Cmd+Shift+R`).
  - Red X = usually a missing comma or quote in `src/data/portfolio.ts`. Click the failed step to see the exact line number, fix it with the pencil icon, and commit again.
- **Undo any mistake:** GitHub saves every previous version. Open the file → click **History** to inspect or copy back the working version.
- **Files to leave alone:** `package.json`, `package-lock.json`, `bun.lock`, `tsconfig.json`, `vite.config.ts`, `metadata.json`, `public/googleb3a4b42a1feef7e8.html`, and `src/data/scholarMetrics.json`.

---

## 7. Optional: Preview Locally on Your Computer

You never *have* to run the site locally, but if you ever want to test big edits before publishing (with Node.js installed):

```bash
npm install          # First time only
npm run dev          # Opens a local preview at http://localhost:3000
npm run lint         # Checks for typos/errors in data & code
npm run build        # Verifies the production build succeeds
```

---

*This README is part of your repository — feel free to edit it anytime on GitHub as your site evolves.*
