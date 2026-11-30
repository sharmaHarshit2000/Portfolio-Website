# Harshit Sharma: Portfolio

Personal portfolio of **Harshit Sharma**, Full-Stack Software Engineer (Bengaluru).

- Live: https://portfolios-personals.netlify.app/
- LinkedIn: https://www.linkedin.com/in/harshitsharma-tech
- GitHub: https://github.com/sharmaHarshit2000

## What's inside

- **Hero** with current role, highlights and resume download
- **Experience** timeline
- **Skills** grouped by area (Frontend, Backend, AI & LLMs, Databases, Cloud, Quality)
- **Projects** with filters (Full-Stack / Backend / Frontend)
- **Certifications** with downloadable certificates
- **Contact form** that really sends messages (Netlify Forms), with an email fallback
- Light and dark themes (follows the system, with a toggle), fully responsive, accessible
  (keyboard focus, skip link, reduced-motion support), SEO and social-share meta tags

## Tech

Plain **HTML, CSS and JavaScript**. No build step, no dependencies.

## Run locally

```bash
python3 -m http.server 5173
# open http://127.0.0.1:5173
```

## Deploy

Hosted on **Netlify** from the `main` branch; every push deploys automatically.

Contact form: in Netlify go to **Site configuration → Forms** and make sure **form detection is enabled**.
Submissions then appear under **Forms → contact**; add an email notification there to get each message in
your inbox.

## Project structure

```
index.html        page content
styles.css        design (theme tokens at the top)
script.js         menu, theme toggle, project filters, contact form
img/              profile photo, favicon
projects/         project screenshots
certifications/   certificate images (cert-*.png) and PDFs
resume/           Harshit-Resume.pdf
```
