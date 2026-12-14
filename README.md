# 🇮🇳 INCREDIBLE BHARAT

India ke **58 destinations**, season-wise travel compass, tiranga animation aur
festival showcase — ek immersive React website.

**Designed & Created by ABUTALIB ANISH**

---

## ⚡ ONE-LINE INSTALL (sabse fast tarika)

Project files panel se **`ONE-LINE-COMMAND-WINDOWS.txt`** (ya MAC-LINUX) kholo,
**poori ek line copy** karo, aur VS Code ke terminal mein **paste + Enter**.

Ek hi line mein ho jayega:
```
✔ incredible-bharat folder banega
✔ saari 23 source files likhi jayengi
✔ npm install chalega
✔ dev server start → http://localhost:5173
```

Fir VS Code mein code kholne ke liye: `code incredible-bharat`

---

## 🚀 VS Code par kaise chalayein (3 steps)

### Step 1 — Node.js install karo (sirf pehli baar)
[nodejs.org](https://nodejs.org) se **LTS version** download karke install karo.
Check karne ke liye terminal mein:
```bash
node -v
```
`v20.19` ya usse naya hona chahiye.

### Step 2 — Folder kholo aur install karo
Is poore folder ko VS Code mein kholo:
**File → Open Folder**

Phir terminal kholo (`` Ctrl + ` ``) aur ye 2 commands chalao:
```bash
npm install
npm run dev
```

### Step 3 — Browser mein kholo
Terminal mein link dikhega:
```
➜  Local:   http://localhost:5173/
```
Click karo — **tiranga animation ke saath website live!** 🎉

Code mein koi bhi change karo, browser apne aap refresh hoga.

---

## 📦 Production build (single HTML file)

```bash
npm run build
```
→ `dist/index.html` banega — **ek hi file**, double-click karke bina server ke
browser mein chalega, aur Netlify/Vercel/GitHub Pages par free host ho jayega.

Preview dekhne ke liye:
```bash
npm run preview
```

---

## 📂 Project Structure

```
├── index.html                 ← title, Google Fonts, meta
├── package.json               ← dependencies
├── vite.config.ts             ← build config
├── tsconfig.json              ← TypeScript rules
└── src/
    ├── main.tsx               ← entry point
    ├── App.tsx                ← sections ka order
    ├── index.css              ← colors, fonts, animations
    ├── data/
    │   ├── content.ts         ← iconic wonders, culture, festivals
    │   └── destinations.ts    ← 58 destinations + seasons
    └── components/
        ├── Preloader.tsx      ← 🇮🇳 tiranga hoisting animation
        ├── Flag.tsx           ← Ashoka Chakra SVG (24 spokes)
        ├── Navbar.tsx         ← menu + scroll progress bar
        ├── Hero.tsx           ← Taj Mahal parallax hero
        ├── Marquee.tsx        ← scrolling places strip
        ├── Legacy.tsx         ← animated counters (UNESCO etc.)
        ├── Iconic.tsx         ← ⭐ horizontal scroll journey
        ├── Regions.tsx        ← 4-region tabbed explorer
        ├── SeasonExplorer.tsx ← ⭐ 58 places + season filters
        ├── Culture.tsx        ← culture bento grid
        ├── Festivals.tsx      ← Diwali, Eid, Kumbh + more
        ├── Footer.tsx         ← creator credit
        └── Shared.tsx         ← reusable animation helpers
```

---

## 🛠️ Tech Stack

| Technology | Kaam |
|---|---|
| React 19 | Component-based UI |
| TypeScript | Type safety |
| Vite 7 | Dev server + build |
| Tailwind CSS v4 | Styling (utility classes) |
| Framer Motion 14 | Animations (scroll, parallax, transitions) |
| Lucide React | Icons |
| Pexels | Free stock photography |

---

## ✨ Website ke Sections

1. **Preloader** — flagpole par tiranga hoist hota hai, Ashoka Chakra ghoomta hai
2. **Hero** — Taj Mahal parallax, "भारत" gold typography
3. **Legacy** — 43 UNESCO sites, 22 languages (animated counters)
4. **Iconic Journeys** — scroll karne par side mein 8 wonders slide hote hain
5. **Regions** — North / South / East / West destinations
6. **Season Compass** — 58 places, 4 seasons, search + filters
7. **Culture** — dances, temples, food, silk, yoga, music
8. **Festivals** — Diwali, Holi, Eid-ul-Fitr, Kumbh Mela aur baaki
9. **Footer** — creator credit

---

## ❓ Problem aa rahi hai?

| Problem | Fix |
|---|---|
| `npm: command not found` | Node.js install karo, phir terminal restart karo |
| Node version error | Node 20.19+ ya 22.12+ install karo |
| Port 5173 already in use | `npm run dev -- --port 3000` |
| Site blank hai | Internet chahiye (fonts/images CDN se aati hain) |
| Install error | `rm -rf node_modules && npm install` |

**`README-INSTALL.md`** mein ek-paste installer ka tareeka bhi hai.
