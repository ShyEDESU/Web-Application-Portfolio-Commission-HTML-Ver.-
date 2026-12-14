# CJ-Kun — Multimedia Artist Portfolio (Pure HTML / CSS / JS Edition)

A dark-themed, mobile-friendly interactive multimedia portfolio built with **pure HTML5**, **modular CSS**, **Vanilla JavaScript**, **HTML5 Canvas**, and the **Web Audio API** — **zero Node.js, zero npm install, and zero build step required**.  
Crafted for **CJ** — a Multimedia Artist working across **Adobe After Effects**, **Adobe Photoshop**, **Adobe Premiere**, and **Blender** to create motion graphic projects, VFX, 3D animations, artworks, and edits.

---

## Table of Contents

1. [What This Website Does (Features)](#what-this-website-does-features)
2. [How Everything Connects (Simple Visual Flow)](#how-everything-connects-simple-visual-flow)
3. [Project Folder Map](#project-folder-map)
4. [Previewing the Website Locally](#previewing-the-website-locally)
5. [Step-by-Step Guide for CJ (No Coding Experience Needed!)](#step-by-step-guide-for-cj-no-coding-experience-needed)
   - [A. How to Add a New Video Edit & Pick Its Thumbnail Timestamp](#a-how-to-add-a-new-video-edit--pick-its-thumbnail-timestamp)
   - [B. How to Add Artworks / Photoshop Stills / Blender Renders](#b-how-to-add-artworks--photoshop-stills--blender-renders)
   - [C. How to Edit Your Bio, Skillsets, Email, or Social Links](#c-how-to-edit-your-bio-skillsets-email-or-social-links)
   - [D. How to Change Your Logo, Social Link Preview, or Tab Title](#d-how-to-change-your-logo-social-link-preview-or-tab-title)
6. [Keyboard Shortcuts](#keyboard-shortcuts)
7. [Tech Stack](#tech-stack)
8. [Uploading to GitHub & Hosting Live (Free, Zero Build)](#uploading-to-github--hosting-live-free-zero-build)

---

## What This Website Does (Features)

- **Zero Build / Pure HTML:** No Node.js, React, or `npm install` needed. Edit `index.html` or `js/data.js` directly and deploy the folder straight to GitHub Pages, Vercel, or Netlify.
- **Dark Studio Theme ("Nocturne Studio") & Mobile Responsive:** Obsidian dark palette (`#08090C`) with electric mint (`#5EEAD4`) and amber (`#F59E0B`) accents, smooth scroll-reveal text transitions, mobile hamburger navigation (`≤ 860px`), and full-screen mobile modals.
- **Interactive Hero Backdrop & Tactile Click SFX:** A 60fps cursor-reactive particle and wave field (`js/hero-canvas.js`) paired with Web Audio click/open/close sound effects (`js/sfx.js`) across the entire site—with dedicated header icons to mute UI sounds or pause ambient motion anytime.
- **Playable Video Showcases with Automatic Timestamp Thumbnails:** Drop any `.mp4` edit into `assets/video/` and set `thumbnailTimeSec` in `js/data.js`. The site automatically captures a still frame from that timestamp on an offscreen `<canvas>` (preventing Opera's floating small-screen popout button on thumbnails), or uses a custom `thumbnailUrl` image if provided.
- **Custom Dark-Studio Video Player (`js/video-player.js`):** Clean dark HUD with timeline scrubbing, custom volume bar, loop toggle, fullscreen mode, and touch-friendly controls.
- **Filterable & Searchable Work Grid:** Automatically shows category filters as new mediums are added, supports instant `/` keyboard search, and creates shareable project links (`#work/<slug>`).
- **DM-First Inquiry Drawer (`js/app.js`):** Smooth slide-over drawer where clients pick scope & timeline, write a brief, and auto-copy their formatted brief to paste directly into **Instagram DM** (`@cjcjay28` or `@cj_art28`), with optional `mailto:` email support if an email is configured.
- **Rich Social Link Previews (Open Graph & Twitter Cards):** Configured in `index.html` using `assets/images/og-logo.png` (`600×600`) so sharing your live link shows CJ's logo, title, and Multimedia Artist description.

---

## How Everything Connects (Simple Visual Flow)

Think of the project like a studio gallery with just **two places you ever need to edit**:
1. **`assets/`** — Your **Media Folder** (where you drop `.mp4` videos, `.png`/`.jpg` artworks, and your logo).
2. **`js/data.js`** — Your **Master Menu File** (where you type titles, descriptions, bio, social links, and point to the files inside `assets/`).

Everything else in `index.html` and `js/app.js` reads from `js/data.js` automatically!

```mermaid
flowchart TD
    Assets["1. Media Files (assets/video & assets/images)"] --> Data["2. Master List (js/data.js)"]
    Data --> Shell["index.html + js/app.js"]
    Shell --> Cards["Project Cards (Timestamp Thumbnails)"]
    Shell --> About["About Section (Bio, Software & Skillsets, Socials)"]
    Shell --> Footer["Studio Footer (Navigation & Channels)"]
    Cards -->|Visitor Clicks Card| Modal["Studio Lightbox Modal"]
    Modal -->|Has videoUrl| VideoPlayer["Custom Dark-Studio Video Player"]
    Modal -->|Has frames/images| ArtViewer["Zoom & Pan Artwork Viewer"]
```

---

## Project Folder Map

```text
CJ Multimedia Portfolio HTML/
├── .gitignore                          # Excludes OS/editor clutter from GitHub
├── index.html                          # Main HTML page, tab title ("CJ-Kun"), favicon & Open Graph tags
├── serve.ps1                           # Built-in Windows local preview server (http://localhost:8080/)
├── README.md                           # This guide
├── assets/
│   ├── video/                          # DROP YOUR .mp4 / .webm VIDEOS HERE
│   │   ├── NewJeans - New Jeans.mp4
│   │   ├── Meovv - burningup.mp4
│   │   └── ingshot - beepbeep.mp4
│   └── images/                         # DROP YOUR LOGO & ARTWORK IMAGES HERE
│       ├── CJLogo.png                  # Full-res logo (header, about card, footer, favicon)
│       └── og-logo.png                 # 600x600 optimized logo for social link previews
├── styles/
│   ├── tokens.css                      # Theme colors & font definitions
│   ├── base.css                        # Base page reset & reduced-motion rules
│   ├── layout.css                      # Header, mobile nav, hero, grids, about & footer layout
│   └── components.css                  # Cards, modals, custom video HUD, drawers & scroll reveals
└── js/
    ├── data.js                         # ★ EDIT THIS FILE for bio, socials, and projects
    ├── sfx.js                          # Tactile Web Audio UI click, open & close sound effects
    ├── hero-canvas.js                  # 60fps cursor-reactive hero backdrop animation
    ├── video-player.js                 # Custom dark-studio video player (scrub, volume, loop, fullscreen)
    └── app.js                          # Page rendering, filters, lightbox, DM drawer & scroll reveals
```

---

## Previewing the Website Locally

Because modern browsers block full video-frame canvas capture when opening raw `file://` paths directly from File Explorer, preview locally with either:

- **Option A — VS Code Live Server *(Easiest)*:** Install the **Live Server** extension in VS Code, right-click `index.html`, and click **Open with Live Server**.
- **Option B — XAMPP (Apache):** Copy this folder into `C:\xampp\htdocs\cj-portfolio\`, start **Apache** in the XAMPP Control Panel, and open **`http://localhost/cj-portfolio/`** in your browser. *(No MySQL/PHP configuration needed—it's 100% static HTML/CSS/JS.)*
- **Option C — Built-in PowerShell Server (`serve.ps1`):** Open PowerShell inside this folder and run:
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\serve.ps1
  ```
  Then open **`http://localhost:8080/`** in your browser.

---

## Step-by-Step Guide for CJ (No Coding Experience Needed!)

You **never** need to touch the complex JavaScript engine files to update your portfolio. Follow these plain-English steps anytime you finish a new edit or artwork.

### A. How to Add a New Video Edit & Pick Its Thumbnail Timestamp

Let's say you exported a new After Effects / Premiere / Blender video called `My Cool Edit.mp4`:

1. **Copy your video into the video folder:**
   - Put `My Cool Edit.mp4` inside:
     `assets/video/`
   - *(Tip: Export as H.264 `.mp4`. Keep files ideally under **25–40 MB** so they stream fast for visitors. GitHub warns on files over **50 MB** and blocks files over **100 MB**.)*

2. **Open `js/data.js`:**
   - Scroll down until you see `PROJECTS: [` (around line 94).
   - You will see existing project blocks (`'01'`, `'02'`, `'03'`) wrapped in `{ ... },`.

3. **Copy & paste a new project block** right before the closing `],` (don't forget the comma `,` after the previous project's `}`):
   ```js
   {
     id: '04',                                  // Next unique number ('04', '05', etc.)
     slug: 'my-cool-edit',                      // URL-friendly name (lowercase, hyphens only, no spaces)
     title: 'My Cool Edit',                     // Title shown on the card
     subtitle: 'AMV & kinetic typography study', // Short 1-line tagline
     discipline: 'motion',                      // Keep 'motion' so it appears under Motion & Video
     year: '2026',                              // Year created
     role: 'Motion Graphics, Editing & VFX',    // Your role
     client: 'Personal Edit Showcase',          // Client name or 'Personal Edit Showcase'
     durationOrFormat: '00:30 · MP4 Video',     // Length & format shown in the popup
     accent: '#5eead4',                         // Highlight color
     featured: true,
     tags: ['After Effects', 'Motion Edit', 'VFX'], // Searchable tags (first 3 show on card)
     description:
       'Write 1-2 sentences explaining the concept or vibe of your edit.',
     processNotes:
       'Edited and composited with Adobe After Effects and Adobe Premiere.',
     tools: ['Adobe After Effects', 'Adobe Premiere'],
     videoUrl: 'assets/video/My Cool Edit.mp4', // ★ EXACT filename inside assets/video/
     thumbnailTimeSec: 8,                       // ★ Timestamp (in seconds) for the card thumbnail!
   },
   ```

4. **Pick your favorite thumbnail timestamp (`thumbnailTimeSec`):**
   - `thumbnailTimeSec: 8` grabs the frame at **0:08**.
   - `thumbnailTimeSec: 14.5` grabs the frame at **0:14.5**.
   - Prefer a **custom Photoshop thumbnail image** instead of a video frame? Put `my-thumb.png` in `assets/images/` and add:
     ```js
     thumbnailUrl: 'assets/images/my-thumb.png',
     ```
     *(If `thumbnailUrl` is present, the site uses that image; otherwise it automatically captures the frame at `thumbnailTimeSec`!)*

5. **Save the file (`Ctrl + S`)** and refresh your browser—your new video card and playable popup will appear immediately!

---

### B. How to Add Artworks / Photoshop Stills / Blender Renders

1. Put your image(s) (`.png`, `.jpg`, or `.webp`) inside **`assets/images/`**, e.g.:
   `assets/images/cyber-poster.png`
2. Open **`js/data.js`** and add a `'visual'` project inside `PROJECTS`:
   ```js
   {
     id: '05',
     slug: 'cyber-poster-series',
     title: 'Cyber Poster Series',
     subtitle: 'Illustration & compositing study',
     discipline: 'visual',
     year: '2026',
     role: 'Digital Artwork & Compositing',
     client: 'Personal Artwork',
     durationOrFormat: '2 High-Res Plates',
     accent: '#f59e0b',
     tags: ['Photoshop', 'Blender', 'Artwork'],
     description: 'Short description of your artwork series.',
     processNotes: 'Painted and composited in Adobe Photoshop with a 3D base from Blender.',
     tools: ['Adobe Photoshop', 'Blender'],
     frames: [
       {
         id: 'cp-01',
         title: 'Plate I — Main Composition',
         caption: 'Final graded artwork.',
         imageUrl: 'assets/images/cyber-poster.png', // ★ Your real image path!
         specs: '3840 × 2160 · Adobe Photoshop',
       },
     ],
   },
   ```
   Visitors can click your card, switch between multiple plates, and click **Inspect 1.75x** to zoom and drag around the details. *(Adding a `'visual'` project also automatically enables the **Visual & Stills** filter tab!)*

---

### C. How to Edit Your Bio, Skillsets, Email, or Social Links

Open **`js/data.js`** and edit `ARTIST_PROFILE` (lines 7–90):
- **`bio`**: Edit the text inside quotes `'...'`. Each line in the `[ ... ]` list becomes one paragraph.
- **`toolkit`**: Add or remove pills under **Software & Skillsets** (e.g., `'Adobe After Effects'`, `'Blender'`, `'VFX'`).
- **`email`**: Optional—leave blank (`''`) for DM-first inquiries via Instagram, or add CJ's real email (e.g. `'cj@gmail.com'`) to automatically show the email copy box and `mailto:` button in the Contact Drawer and Footer.
- **`socials`**: Update any URL, `@handle`, label, or `note` (e.g., keeping your Art Instagram and Mograph Edits Instagram clearly separated).

---

### D. How to Change Your Logo, Social Link Preview, or Tab Title

- **Site Logo Image:** Replace **`assets/images/CJLogo.png`** with a new square PNG named `CJLogo.png`. It automatically updates the browser tab icon, top navigation bar, About card, and footer.
- **Link Preview Image (Discord / Messenger / X):** Also replace **`assets/images/og-logo.png`** with a compressed `600×600` PNG version of your new logo.
- **Browser Tab Title & Link Preview Text:** Open **`index.html`** and edit `<title>CJ-Kun</title>` or the `og:title` / `og:description` meta tags.
  *(Tip: Once you have your live Vercel/GitHub Pages URL, replacing `assets/images/og-logo.png` in `og:image` and `twitter:image` inside `index.html` with your full `https://your-site.vercel.app/assets/images/og-logo.png` ensures strict scrapers like Facebook/X always show the logo.)*

---

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `/` | Focus the work search bar (when 2+ works exist) |
| `Esc` | Close the Studio Modal or Inquiry Drawer |
| `←` / `→` | Switch to previous / next project inside the Studio Modal |
| `Space` | Play / Pause video inside the Studio Video Player |
| `M` | Mute / Unmute video |
| `F` | Toggle Fullscreen video |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Markup** | Semantic HTML5 (`index.html`) + Open Graph & Twitter Card metadata |
| **Styling** | Modular CSS3 (`tokens.css`, `base.css`, `layout.css`, `components.css`) using CSS Custom Properties, Grid, Flexbox & `IntersectionObserver` scroll transitions |
| **Logic & Interactivity** | Pure Vanilla JavaScript (ES6) — zero frameworks, zero Node.js, zero build tools |
| **Video & Graphics** | HTML5 `<video>` custom player (`video-player.js`), offscreen `<canvas>` timestamp thumbnail capture, and 60fps `<canvas>` Hero backdrop (`hero-canvas.js`) |
| **Sound Effects** | Web Audio API (`sfx.js` synthesized tactile UI clicks + `DynamicsCompressorNode` limiter) |
| **Icons** | Crisp inline SVG UI & monochrome social icons (`app.js`, `video-player.js`) |
| **Local / Static Hosting** | Works on **XAMPP (Apache)**, **VS Code Live Server**, **GitHub Pages**, **Vercel**, **Netlify**, or `serve.ps1` |

---

## Uploading to GitHub & Hosting Live (Free, Zero Build)

### Option 1 — Using GitHub Desktop *(Easiest)*
1. Open **GitHub Desktop** → **File → Add local repository** → choose this `CJ Multimedia Portfolio HTML` folder.
2. Click **Create a repository** → **Publish repository** to upload it to a new GitHub repo.
3. Going forward, whenever you add new videos or edit `js/data.js`, click **Commit to main** → **Push origin** in GitHub Desktop.

### Option 2 — Using Git in the Terminal
```bash
git init
git add .
git commit -m "Initial commit: CJ Multimedia Portfolio (HTML Edition)"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### Free Live Hosting (Vercel, Netlify, or GitHub Pages)
- **GitHub Pages:** In your GitHub repo go to **Settings → Pages** → set Source to **Deploy from a branch** (`main` / `/ (root)`) → **Save**. Your site goes live at `https://<your-username>.github.io/<your-repo-name>/` with zero build step!
- **Vercel / Netlify:** Import the GitHub repository and leave Build Command empty (Framework Preset: **Other** / Static) and Output Directory empty / `.` — it deploys immediately!
