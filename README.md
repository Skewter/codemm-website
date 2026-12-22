# Codemm Services

This repository contains the website for Codemm Services. It describes the company's services and AI offerings and includes a project inquiry page and a client portal demo. [Visit codemm.in](https://codemm.in/).

The site uses HTML, CSS, and vanilla JavaScript. A static web server can serve the files directly.

## Run locally

On Windows, open PowerShell and run the following commands from the folder where you want to clone the site. You'll need Git and Python 3.

```powershell
git clone https://github.com/Skewter/codemm-website.git
Set-Location codemm-website
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/) and check that the page loads with its styles and favicon. Press Ctrl+C in PowerShell to stop the server.

## Where to make changes

- Edit `index.html` for the homepage and the other HTML files for their corresponding pages.
- Edit `style.css` for shared styles and `script.js` for page interactions.
- Update the favicon links and `site.webmanifest` when changing icon filenames. The site loads these assets from the domain root.
- Update `sitemap.xml` when public page URLs change.

## Forms

The login and password reset pages simulate account actions in the browser. The project inquiry and AI consultation forms display confirmation messages locally. All four forms run without a backend, so they perform no account changes and store or send no submissions.
