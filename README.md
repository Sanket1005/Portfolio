# 🎨 Portfolio — Graphic Designer & Web Developer

A sleek, dark-themed React portfolio with custom cursor, smooth animations, and a sharp editorial aesthetic. Built with React + Vite + Framer Motion.

---

## 📁 File Structure

```
portfolio/
├── index.html                  ← HTML entry point (loads fonts too)
├── vite.config.js              ← Vite config
├── package.json                ← Dependencies
├── README.md                   ← You're here
│
└── src/
    ├── main.jsx                ← React app root (imports global CSS)
    ├── App.jsx                 ← Assembles all sections
    │
    ├── data/
    │   └── portfolio.js        ← ⭐ ALL your content lives here
    │
    ├── styles/
    │   ├── global.css          ← CSS variables, reset, scrollbar
    │   └── sections.css        ← Shared section/container utilities
    │
    └── components/
        ├── Cursor.jsx / .css   ← Custom animated mouse cursor
        ├── Navbar.jsx / .css   ← Sticky nav with mobile menu
        ├── Hero.jsx / .css     ← Landing section with stats
        ├── Work.jsx / .css     ← Projects grid with filter tabs
        ├── About.jsx / .css    ← Bio, skills, experience timeline
        ├── Services.jsx / .css ← Services + process strip
        ├── Contact.jsx / .css  ← Contact form + info
        └── Footer.jsx / .css   ← Footer with links
```

---

## 🚀 Quick Start

### 1. Prerequisites
Make sure you have **Node.js 18+** installed:
```bash
node -v   # should show v18 or higher
```

### 2. Install dependencies
```bash
cd portfolio
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open **http://localhost:5173** in your browser.

### 4. Build for production
```bash
npm run build
```
This creates a `dist/` folder you can deploy anywhere.

### 5. Preview production build
```bash
npm run preview
```

---

## ✏️ How to Customize

### Your personal info, projects & skills
**Everything is in one file:** `src/data/portfolio.js`

Open it and edit:
- `personal` — your name, email, bio, social links
- `projects` — add/remove/edit your projects
- `skills` — skill names and levels (0–100)
- `experience` — your work history
- `services` — what you offer

### Colors & fonts
Edit `src/styles/global.css` — look for the `:root` block:

```css
:root {
  --accent: #e8ff47;      /* Main accent (yellow-green) → change to your brand color */
  --accent-2: #ff6b35;    /* Secondary accent (orange) */
  --accent-3: #7c3aed;    /* Tertiary accent (purple) */
  --bg: #0a0a0a;          /* Main background */
  --text-primary: #f0f0f0;/* Main text */
}
```

### Fonts
In `index.html`, swap the Google Fonts link. Then update `--font-display` and `--font-body` in `global.css`.

---

## 📸 Adding Real Project Images

In `Work.jsx`, the `project-visual` div shows a placeholder. To use real images:

```jsx
// In ProjectCard, replace the .project-visual-inner with:
<img src="/images/my-project.jpg" alt={project.title} className="project-img" />
```

Put your images in the `public/images/` folder (create it).

---

## 📬 Making the Contact Form Work

The form is set up but needs a backend. Easiest options:

### Option A — Formspree (free, no code)
1. Go to https://formspree.io and create a form
2. In `Contact.jsx`, update the `handleSubmit` function:
```js
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
});
```

### Option B — EmailJS (free tier)
1. Sign up at https://emailjs.com
2. `npm install @emailjs/browser`
3. Follow their React guide

---

## 🌐 Deploying

### Vercel (recommended — free)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
```
Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
Then: `npm run deploy`

---

## 🎨 Theming Ideas

| Mood | `--bg` | `--accent` | Font Suggestion |
|------|--------|------------|-----------------|
| Dark yellow (current) | `#0a0a0a` | `#e8ff47` | Syne + DM Sans |
| Dark blue | `#050a18` | `#60a5fa` | Space Grotesk + Inter |
| Dark green | `#060f0a` | `#4ade80` | Syne + Fira Code |
| Light minimal | `#fafafa` | `#111111` | Playfair + DM Sans |

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool / dev server |
| Framer Motion | Animations |
| React Router DOM | (available if you add pages later) |
| React Icons | Icon library |
| Google Fonts | Typography (Syne + DM Sans) |

---

## 🧩 Adding New Sections

1. Create `src/components/MySection.jsx` and `MySection.css`
2. Import and use the `.section` and `.container` classes from `sections.css`
3. Add it to `src/App.jsx` in the `<main>` block
4. Add a nav link in `Navbar.jsx` → `navLinks` array

---

Happy shipping! 🚀
