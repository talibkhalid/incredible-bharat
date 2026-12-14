<div align="center">
# 🇮🇳 INCREDIBLE BHARAT
### अविश्वसनीय भारत — The Chronicle of India's Destinations, Seasons & Culture
<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/Framer_Motion-Animation-FF4785?style=for-the-badge&logo=framer&logoColor=white" />
**58 destinations · 4 seasons · 10 categories · 1 living culture**
[![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-Incredible_Bharat-e2762c?style=for-the-badge)](https://talibkhalid.github.io/incredible-bharat/)
[![Made in India](https://img.shields.io/badge/Made%20in-India%20❤️-FF9933?style=for-the-badge)](#-credits)
</div>
---
## 📖 About
> **"One land, a thousand lifetimes."**
**Incredible Bharat** is an immersive travel & culture discovery experience that maps
India's greatest destinations against its four distinct seasons — because the best time
to stand before the Taj is not the best time to cross the passes of Ladakh.
The site opens with a **tricolour flag hoisting ceremony**, unrolls through a
**horizontal-scroll journey** across eight wonders, and lets you explore **58 destinations**
through a live **Season Compass** with instant filtering.
<div align="center">
| 🕉️ Heritage | 🗓️ Seasons | 🎭 Culture | 🪔 Festivals |
|:---:|:---:|:---:|:---:|
| 58 places | 4 windows | 6 traditions | 6 celebrations |
</div>
---
## ✨ Features
- 🇮🇳 **Tiranga Hoisting Preloader** — golden pole rises, the flag unfurls stripe by stripe, and the 24-spoke Ashoka Chakra spins into place
- 🏛️ **Horizontal Scroll Journey** — vertical scrolling drives eight wonders sideways across the screen
- 🧭 **Season Compass** — pick Winter / Summer / Monsoon / Autumn and instantly filter 58 destinations by region, category and free-text search
- 📊 **Animated Counters** — 43 UNESCO sites, 22 languages, 8 classical dances, 5,000+ years
- 🎨 **Culture Bento Grid** — Kathakali, temple geometry, thali cuisine, Banarasi silk, yoga and ragas
- 🪔 **Festival Calendar** — Diwali, Holi, Durga Puja, Onam, Pushkar Mela, **Eid-ul-Fitr** and the Kumbh Mela
- 📱 **Fully Responsive** — fluid `clamp()` typography, no fixed pixel widths
- ♿ **Accessible** — `prefers-reduced-motion` friendly, semantic HTML, visible focus states
---
## 🧭 Season Compass — When To Go Where
| Season | Months | The Window | Best For |
|:---:|:---:|:---|:---|
| ❄️ **Winter** | Dec – Feb | *The golden window* | Rajasthan, Goa, Kerala, Tamil Nadu, Delhi, Varanasi |
| ☀️ **Summer** | Mar – Jun | *Escape upward* | Ladakh, Kashmir, Spiti, Himachal, Uttarakhand, Coorg |
| 🌧️ **Monsoon** | Jul – Sep | *The green rebirth* | Meghalaya, Western Ghats, Kerala, Valley of Flowers |
| 🍂 **Autumn** | Oct – Nov | *Festival of light* | Bihar, Odisha, Bengal, Nepal border, Kutch |
> 💡 **Rule of thumb** — when the plains touch 45 °C, India goes vertical. When the
> rivers swell, the hills turn emerald. When the air cools, the desert opens.
---
## 🗺️ Destinations
<details>
<summary><b>North</b> — 28 places</b></summary>
Taj Mahal · Varanasi · Jaipur · Ranthambore · Amritsar · Delhi · Rishikesh · Ladakh ·
Spiti · Manali · Shimla · Dharamshala · Srinagar · Gulmarg · Pahalgam · Nainital ·
Mussoorie · Auli · Valley of Flowers · Jim Corbett · Haridwar · Mathura & Vrindavan
</details>
<details>
<summary><b>South</b> — 21 places</summary>
Kerala Backwaters · Munnar · Kochi · Wayanad · Athirappilly · Madurai · Mahabalipuram ·
Pondicherry · Ooty · Kodaikanal · Rameswaram · Kanyakumari · Hampi · Mysuru · Coorg ·
Gokarna · Hyderabad · Tirupati · Andaman Islands · Lakshadweep · Udaipur*
</details>
<details>
<summary><b>West & Central</b> — 15 places</summary>
Goa · Rann of Kutch · Gir · Ajanta & Ellora · Mumbai · Lonavala · Mahabaleshwar ·
Khajuraho · Bandhavgarh · Kanha · Orchha · Sanchi · Jaisalmer · Jodhpur · Pushkar · Bikaner · Mount Abu
</details>
<details>
<summary><b>East & Northeast</b> — 17 places</summary>
**Bodh Gaya** · Nalanda · Rajgir · Konark · Puri · Kolkata · Sundarbans · Darjeeling ·
Gangtok · Kaziranga · Majuli · Shillong · Cherrapunji · Tawang · Ziro Valley
</details>
---
## 🛠️ Tech Stack
| Layer | Choice | Why |
|:---|:---|:---|
| **UI** | React 19 | Component architecture, hooks-driven state |
| **Language** | TypeScript | Strict typing for the destination data model |
| **Build** | Vite 7 | Instant HMR, ~3 s production builds |
| **Styling** | Tailwind CSS v4 | `@theme` design tokens + utility classes |
| **Motion** | Framer Motion 14 | Scroll-linked parallax, `AnimatePresence` exits |
| **Icons** | Lucide React | Consistent 24 px stroke set |
| **Imagery** | Pexels | Free-licensed photography with creator credit |
---
## 📁 Project Structure
```
incredible-bharat/
├── index.html                     # Entry · Google Fonts · meta
├── package.json                   # Scripts & dependencies
├── vite.config.ts                 # Vite + singlefile plugin
├── tsconfig.json                  # TypeScript rules
└── src/
    ├── main.tsx                   # React root
    ├── App.tsx                    # Section order
    ├── index.css                  # Palette, keyframes, grain
    ├── data/
    │   ├── content.ts             # Iconic wonders · culture · festivals
    │   └── destinations.ts        # 58 places · 4 seasons · 10 categories
    └── components/
        ├── Preloader.tsx          # 🇮🇳 Tiranga hoisting animation
        ├── Flag.tsx               # Ashoka Chakra SVG (24 spokes)
        ├── Navbar.tsx             # Nav + scroll progress bar
        ├── Hero.tsx               # Taj Mahal parallax
        ├── Marquee.tsx            # Scrolling places strip
        ├── Legacy.tsx             # Animated counters
        ├── Iconic.tsx             # ⭐ Horizontal scroll journey
        ├── Regions.tsx            # 4-region tabbed explorer
        ├── SeasonExplorer.tsx     # ⭐ 58 places + filters + search
        ├── Culture.tsx            # Culture bento grid
        ├── Festivals.tsx          # Diwali · Eid · Kumbh
        ├── Footer.tsx             # Creator credit
        └── Shared.tsx             # Reveal · counters · orbit badge
```
---
## 🎨 Design System
Inspired by **Indian block-printed textiles** and **Mughal miniature painting**.
| Token | Hex | Role |
|:---|:---|:---|
| `--color-ink` | `#14100A` | Primary background |
| `--color-paper` | `#F5ECDC` | Text & light sections |
| `--color-saffron` | `#E2762C` | Primary accent |
| `--color-gold` | `#C89B4E` | Ornament & highlight |
| `--color-maroon` | `#6E1E26` | Secondary accent |
| `--color-peacock` | `#17483F` | Culture section |
**Type** — `Fraunces` (display serif) · `Manrope` (body) · `Tiro Devanagari Serif` (Hindi)
---
## 🚀 Getting Started
### Prerequisites
- **Node.js** ≥ 20.19 — [nodejs.org](https://nodejs.org)
- **Git** — [git-scm.com](https://git-scm.com)
### Install & run
```bash
git clone https://github.com/talibkhalid/incredible-bharat.git
cd incredible-bharat
npm install
npm run dev          # → http://localhost:5173
```
### Production build
```bash
npm run build        # → dist/index.html  (single self-contained file)
npm run preview
```
> 📦 The build uses `vite-plugin-singlefile`, so the entire app compiles into **one
> HTML file** that runs by double-click — no server required.
---
## 👨‍💻 Credits
<div align="center">
**Designed & Created by  A B U T A L I B  A N I S H**
*Photography courtesy of [Pexels](https://www.pexels.com) artists ·
Fonts by [Google Fonts](https://fonts.google.com)*
**जय हिन्द 🇮🇳**
</div>
