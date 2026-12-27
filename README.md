# EEEE2065 C++ Study Guide

An offline-ready, W3Schools-style study website for **EEEE2065 — Design and Implementation of Engineering Software (C++)** (University of Nottingham Malaysia, 2026–2027). Zero external dependencies, no build step, and responsive across desktop, iPad Landscape (`1024×768`), and iPad Portrait (`768×1024`).

---

## 1. Open Offline on Windows

1. Open the `study-site/` folder in File Explorer.
2. Double-click **`index.html`**.
3. It opens directly in your default browser (Edge, Chrome, or Firefox) via `file://` — no web server, Node.js, or internet connection required.

Everything works locally, including:
- Instant search across topics, syntax, and exam traps
- Exam LO filters (`All`, `LO1`, `LO2`, `LO3`, `LO5`)
- Dark/Light mode (including all 11 inline SVG diagrams)
- One-click code **Copy** (includes an offline `file://` clipboard fallback)
- Local **Mark as Read** tracking

---

## 2. Host for Free for iPad Safari (2 Minutes)

iPadOS Safari restricts full multi-file interactivity on local `file://` folders. Publish just the `study-site/` folder for free using either option below:

### Option A — Netlify Drop (Fastest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the **`study-site`** folder onto the page.
3. Open the generated `https://...netlify.app` link on your iPad in Safari.

### Option B — GitHub Pages
1. Create a GitHub repository and upload the **contents** of `study-site/` (`index.html`, `css/`, `js/`, `data/`) to the root of the `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** / **`/ (root)`**, and click **Save**.
4. After ~1 minute, open your `https://<username>.github.io/<repo>/` URL in Safari on iPad.

---

## 3. Pin to iPad Home Screen

1. Open your hosted study guide URL in **Safari** on iPad.
2. Tap the **Share** button (square with upward arrow).
3. Select **Add to Home Screen**.
4. Name it `EEEE2065 C++` and tap **Add**.

It launches full-screen like a native study app with safe-area padding, a slide-out sidebar drawer, and `44px+` touch targets.

---

## 4. Sync Progress Between Laptop and iPad

Because progress is stored locally in your browser (`localStorage`), Windows and iPad keep separate progress lists until you sync them:

1. Click **Sync Progress** at the bottom of the left sidebar.
2. Under **Your Progress Code**, click **Copy Code** (a compact Base64 JSON string representing your completed topics).
3. Send the code to your other device (Notes, AirDrop, email, or messaging app).
4. On the other device, open **Sync Progress**, paste the code into the box, and choose:
   - **Merge Progress** — keeps existing completed topics and adds the ones from the code.
   - **Replace Progress** — matches the exact list inside the code.

---

## 5. Verification

Run the automated static and C++ verification harness from the workspace root:

```bash
python study-site/tests/verify_site.py --phase core
python study-site/tests/verify_site.py --phase highlighter
python study-site/tests/verify_site.py --phase diagrams
python study-site/tests/verify_site.py --phase ui
```
