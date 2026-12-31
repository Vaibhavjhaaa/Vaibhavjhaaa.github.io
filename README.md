# Data Science & AI Engineer Portfolio

**Live Portfolio:** https://vaibhavjhaaa.github.io/

A modern, dark-themed portfolio built with pure **HTML, CSS, and JavaScript**—zero build tools required. Double-click `index.html` to run locally, or view it live on GitHub Pages at [vaibhavjhaaa.github.io](https://vaibhavjhaaa.github.io/).

## Folder Structure

- `index.html` — Main portfolio page (Hero + AI Model Card Console, About, Skills, Projects, Experience, Education, Contact).
- `styles.css` — Dark obsidian & electric cyan/indigo responsive theme with glassmorphism and subtle animations.
- `data.js` — **Edit this file** to update your name, bio, skills, projects, experience, social links, and photo/resume paths.
- `script.js` — Renders all sections from `data.js` and powers the interactive CLI terminal, project filters, architecture modal, and neural background.
- `resume.html` — ATS-friendly printable CV page automatically synced from `data.js` (click **Print / Save as PDF**).
- `assets/` — Place your optional profile photo or custom PDF resume here.

## How to Customize (2 Minutes)

1. Open `data.js` in any editor.
2. Update `profile` (your `name`, `initials`, `headline`, `location`, `email`, and `tagline`).
3. Update `skills`, `projects`, `experience`, `education`, and `socials`.
4. **Optional Photo**: Put your photo in `assets/profile.jpg` and set `avatarImage: "assets/profile.jpg"` in `data.js`.
5. **Optional PDF Resume**: Put your PDF in `assets/My_Resume.pdf` and set `customResumePdf: "assets/My_Resume.pdf"` in `data.js` (or keep `""` to use the built-in printable `resume.html`).

## Free Deployment Options

- **GitHub Pages**: Push this folder to a GitHub repo -> *Settings -> Pages -> Deploy from branch (`main`)*.
- **Netlify Drop**: Drag and drop the `ai-portfolio` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Vercel**: Run `vercel` or import the GitHub repo as a static site.
