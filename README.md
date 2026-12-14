# Subhash Kumar — Interactive 3D Portfolio

Personal 3D portfolio of **Subhash Kumar** — BCA Undergraduate at **DPG Degree College, Gurugram** *(Affiliated to Maharshi Dayanand University, Rohtak)*, Web Developer, Content Creator & Video Editor.

## Features
- **Real-time 3D WebGL Scene (`Three.js`):** Interactive polyhedral core, orbital rings, and layered particle matrix responding smoothly to mouse parallax and scroll depth.
- **3D Tilt & Specular Glass Cards:** Hardware-accelerated perspective tilt and dynamic cursor spotlight.
- **Zero-Build Native ESM:** Works directly on any static host (including GitHub Pages) with zero bundler lock-in or native binary dependencies.
- **Live Modular Academic Tracker:** Automatically calculates cumulative CGPA, degree progress (`2/6` semesters), total credits, and SGPA trajectory (`7.05 → 8.29`) from `src/data/portfolioData.js`.
- **Filterable Skills & Showcase:** Instant filtering across Web Development, Programming & CS Core, and Content Creation & Editing.

---

## How to Update Anytime (30-Second Guide)

All content lives in **`src/data/portfolioData.js`**. You never need to touch HTML or CSS to add new achievements:

1. **New Semester Result (Sem 3, Sem 4, ...):**
   Open `src/data/portfolioData.js`, go to `bcaProgram.semesters`, and add a new semester object using the template comment right below Semester 2. Your **CGPA, progress bar, and SGPA bars recalculate automatically**.
2. **New Project or Video Edit:**
   Add an entry to `projects` (`category: 'web'` or `'creative'`).
3. **New Certificate or Hackathon:**
   Add an entry to `certifications`.
4. **Update Profile Photo:**
   Replace `assets/images/subhash-profile.jpg` (or update `profile.avatar` in `src/data/portfolioData.js`).

---

## Local Preview & Testing

```bash
npm test      # Run automated data, academic stats, asset & XSS/render tests
npm run dev   # Start local server at http://127.0.0.1:4173
```

## GitHub Pages Deployment
A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.
In your GitHub repository: **Settings → Pages → Build and deployment → Source: GitHub Actions** *(or deploy directly from `main` branch root — both work cleanly!)*.
