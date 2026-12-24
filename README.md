# Syarif Osa Reshky Bin Resmin — Interactive 3D Water-Pool Portfolio

Live portfolio hosted on GitHub Pages featuring a **Three.js GPGPU interactive water pool**, **split-view case studies**, **local MP3 background music controls (Play / Stop / Volume)**, a searchable **All Jobs** drawer, and a built-in **no-code `/admin` panel** powered by **Sveltia CMS**.

Live URL: `https://alongsyarif-bot.github.io/portfoliosyarif/`

## Features
- **Interactive 3D Water Pool:** Real-time WebGL ripple simulation with caustic lighting, pointer/touch ripples, responsive floor typography, and dark/light theme toggle.
- **Split-View Case Studies:** Clicking **About** or any floating project tile docks the pool to the edge and opens tabbed case-study views.
- **Background Music:** Built-in `▶ PLAY`, `■ STOP`, and volume slider (saved in `localStorage`) wired to `./assets/ambient.mp3`.
- **No-Code Content Management (`/admin`):** Update your profile, add new floating pool buttons, achievements, or **All Jobs** entries directly from your phone or laptop without editing code.

## Project Structure
```text
├── index.html          # Main layout, top bar, audio controls, pool frame & drawers
├── style.css           # Dark/light theme variables, responsive pool & dock layout
├── script.js           # Three.js GPGPU water shader, audio controller & site.json loader
├── site.json           # Editable portfolio data (profile, skills, achievements, buttons, jobs)
├── assets/
│   └── ambient.mp3     # Upload your background MP3 track here
└── admin/
    ├── index.html      # Sveltia CMS entry point (/admin)
    └── config.yml      # Visual form schema for site.json
