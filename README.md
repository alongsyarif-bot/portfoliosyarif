# Syarif Osa Reshky Bin Resmin — Interactive 3D Engineering Portfolio

Zero-build portfolio website featuring a **Three.js GPGPU water pool**, **interactive 3D project buoys**, **GSAP buoyancy animations**, an **Algae AI metrics strip**, **project filters**, and a **floating All Jobs drawer** synced with Google Sheets.

## Files
- `index.html` — Structure and CDN links (Three.js 0.158.0, GSAP 3.15.0)
- `style.css` — Light/dark themes, glass cards, status pill colors, responsive layout
- `script.js` — Water shader simulation, buoys, filters, contact form, and Google Sheets CSV sync

## Quick Setup (Replace Placeholders)
In `index.html`:
- Replace `YOUR_GITHUB_USERNAME` with your GitHub username
- Replace `YOUR_LINKEDIN_USERNAME` with your LinkedIn handle
- Replace `your.email@example.com` with your email address
- Optionally add your CV PDF at `assets/Syarif_Osa_Reshky_CV.pdf`

In `script.js` (for live updates without editing code):
1. Create a Google Sheet with tab `Jobs` and Row 1 headers: `title | role | date | status | url`
2. Go to **File → Share → Publish to web** → choose **Jobs** → **CSV (.csv)** → copy the URL
3. Paste that URL into `JOBS_SHEET_CSV_URL` in `script.js`
4. *(Optional)* Repeat for a `Profile` tab (`key | value`) into `PROFILE_SHEET_CSV_URL`

## Deploy to GitHub Pages

### Using Git (Computer)
```bash
git init
git add .
git commit -m "Initial commit: 3D water pool portfolio"
git branch -M main
git remote add origin [https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git)
git push -u origin main










