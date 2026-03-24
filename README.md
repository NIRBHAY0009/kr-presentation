# Knowledge Representation — AI Course Presentation

A beautiful, interactive UI-based presentation built with pure HTML, CSS, and JavaScript. No frameworks needed.

---

## 🚀 Step-by-Step Setup in VS Code + Deploy to Vercel

### STEP 1 — Install Prerequisites

Make sure you have these installed:
- **Node.js** (v18+): https://nodejs.org
- **Git**: https://git-scm.com
- **VS Code**: https://code.visualstudio.com
- **Vercel CLI**: Run in terminal → `npm install -g vercel`

---

### STEP 2 — Open Project in VS Code

1. Open VS Code
2. Go to **File → Open Folder**
3. Select the `kr-presentation` folder
4. You'll see this structure:

```
kr-presentation/
├── public/
│   ├── index.html      ← All 10 slides
│   ├── style.css       ← Styling & animations
│   └── app.js          ← Navigation logic
├── vercel.json         ← Vercel config
└── README.md           ← This file
```

---

### STEP 3 — Preview Locally in VS Code

**Option A — Live Server Extension (Recommended):**
1. Install the **"Live Server"** extension in VS Code (by Ritwick Dey)
2. Right-click `public/index.html`
3. Click **"Open with Live Server"**
4. Your browser opens at `http://localhost:5500` 🎉

**Option B — Terminal:**
```bash
cd kr-presentation/public
npx serve .
# Open http://localhost:3000
```

---

### STEP 4 — Initialize Git Repository

Open the VS Code terminal (**Terminal → New Terminal**) and run:

```bash
git init
git add .
git commit -m "Initial commit: KR Presentation"
```

---

### STEP 5 — Deploy to Vercel

#### Option A — Vercel CLI (Fastest)

```bash
# Login to Vercel (opens browser)
vercel login

# Deploy!
vercel

# Follow the prompts:
# Set up and deploy? → Yes
# Which scope? → Your account
# Link to existing project? → No
# Project name? → kr-presentation (or any name)
# In which directory is your code located? → ./
# Want to override settings? → No

# Your live URL will be shown! e.g.:
# ✅  https://kr-presentation-abc123.vercel.app
```

#### Option B — Vercel Dashboard (No CLI needed)

1. Go to https://vercel.com and sign up/login
2. Click **"Add New Project"**
3. Click **"Import Git Repository"** → connect your GitHub
4. Push your code to GitHub first:
   ```bash
   # Create a repo on github.com, then:
   git remote add origin https://github.com/YOUR_USERNAME/kr-presentation.git
   git push -u origin main
   ```
5. Import the repo on Vercel → click **Deploy**
6. Done! You get a live URL instantly 🎉

---

### STEP 6 — Custom Domain (Optional)

1. In Vercel dashboard → your project → **Settings → Domains**
2. Add your custom domain or use the free `.vercel.app` URL

---

## ⌨️ Presentation Controls

| Key | Action |
|-----|--------|
| `→` / `Space` | Next slide |
| `←` | Previous slide |
| `Home` | First slide |
| `End` | Last slide |
| Click dots | Jump to slide |
| Swipe left/right | Mobile navigation |

---

## 📂 File Guide

| File | Purpose |
|------|---------|
| `public/index.html` | All 10 slides as `<section>` elements |
| `public/style.css` | Colors, layout, animations |
| `public/app.js` | Slide switching, keyboard & touch |
| `vercel.json` | Tells Vercel how to serve static files |

---

## 🎨 Customization Tips

- **Change colors**: Edit CSS variables in `:root {}` in `style.css`
- **Add a slide**: Copy any `<section class="slide">` block in `index.html`, give it a new id (`slide-11`), and update `TOTAL = 11` in `app.js`
- **Edit content**: Just edit the HTML text inside each slide section

---

Built for AI Course · Knowledge Representation Using Rules & Semantic Nets · 2026
