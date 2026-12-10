# dizzyfishinpond

A playful pond-themed personal website for a student to share games, coding projects, and drawings.

It uses **plain HTML, CSS, and JavaScript only**. There are no frameworks, package installs, or build steps.

## Files

- `index.html` — all page content and the editable game/drawing blocks
- `style.css` — colors, layout, animations, responsive phone/tablet styles
- `script.js` — mobile menu, active navigation, image placeholders, and lightbox
- `images/` — your screenshots and drawings
- `images/ADD-YOUR-IMAGES.txt` — the exact image filenames the page expects
- `images/favicon.svg` — the small fish browser-tab icon

## Run it on your computer

Just double-click `index.html`. It should open in your browser.

The Google Fonts link needs internet, but the site still works with ordinary system fonts if fonts cannot load.

## Easy editing map

- **Site name, intro, sections, and all writing:** edit text directly in `index.html`.
- **Game/project links:** search in `index.html` for `PASTE YOUR ITCH.IO OR PROJECT LINK`.
- **Add a game/project:** search for `ADD A NEW GAME OR PROJECT CARD`, copy the whole `<article class="project-card">` block, paste it after the last card, and edit it.
- **Add a drawing:** search for `ADD A NEW DRAWING`, copy the whole `<figure class="drawing-card">` block, paste it inside the correct year's `.drawing-grid`, and edit the image and title.
- **Add a new year:** search for `ADD A NEW YEAR GROUP`, copy the whole `<section class="timeline-year">` block, and change the year.
- **Colors and fonts:** edit the variables at the top of `style.css` in `:root`.
- **Images:** add files to `images/` using the names in `images/ADD-YOUR-IMAGES.txt`, or change the `src="images/..."` paths in `index.html` to match your filenames.

Before your own images are added, the site creates labeled pond-colored placeholders. The real images appear automatically once the matching files are present.

## Publish free with GitHub Pages

### Option A: upload in the GitHub website

1. Create a free GitHub account and verify your email.
2. Click the **+** icon in the top-right, then choose **New repository**.
3. Name the repository `dizzyfishinpond` (or another name you like).
4. Set visibility to **Public**.
5. Click **Create repository**.
6. On the new repository page, click **Add file → Upload files**.
7. Open your project folder on your computer. Drag these into the GitHub upload area:
   - `index.html`
   - `style.css`
   - `script.js`
   - the whole `images` folder
8. Wait until GitHub lists the files, then click **Commit changes**.
9. In your repository, open **Settings → Pages**.
10. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
11. Under **Branch**, choose **main** and the folder **/ (root)**, then click **Save**.
12. Wait about 1–3 minutes and refresh the Pages settings page. GitHub will show your site address:

`https://YOUR-GITHUB-USERNAME.github.io/dizzyfishinpond/`

Important: `index.html` must be at the top level of the repository. It should not be inside another folder such as `website/index.html`.

If dragging the `images` folder does not upload its contents in your browser, use GitHub Desktop below, or first open the `images` folder in your repository and upload the images there.

### Option B: GitHub Desktop

1. Create the public GitHub repository as described above.
2. Install and open **GitHub Desktop**, then sign in to GitHub.
3. On the GitHub repository page, click **Code → Open with GitHub Desktop** to clone it.
4. Copy `index.html`, `style.css`, `script.js`, and the `images` folder into the cloned repository folder.
5. Return to GitHub Desktop, write a summary such as `Add my pond website`, and click **Commit to main**.
6. Click **Push origin**.
7. Enable Pages using steps 9–12 above.

## Update the site later

After editing files on your computer, upload the changed files again on GitHub or commit and push with GitHub Desktop. GitHub Pages will rebuild the site automatically.
