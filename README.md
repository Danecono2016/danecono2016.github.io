# danecono2016.github.io

Personal website of Daniel Ebere, P.Eng.: mechanical design engineering experience, education, skills, and machine learning projects.

**Live site:** https://danecono2016.github.io

| Page | What it shows |
|---|---|
| `index.html` | Profile, professional experience, selected engineering work, education and skills |
| `projects.html` | GitHub projects: a timeline of every repository, the heat shield defect detection results with charts, and the fruit and coursework notebooks |
| `photo.jpg` | Portrait used on the home page |

The site is plain HTML, CSS and a little JavaScript, with no build step and no external dependencies, so it loads fast and works on any static host.

## Preview locally

```bash
git clone https://github.com/Danecono2016/danecono2016.github.io.git
cd danecono2016.github.io
python -m http.server 8000
```

Open http://localhost:8000 in a browser.

## Deploy

The site is served by **GitHub Pages** from the `main` branch.

1. Edit `index.html` or `projects.html`.
2. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Update projects"
   git push
   ```
3. GitHub rebuilds the site in about a minute. Progress shows under the repository's **Actions** tab, and the settings are under **Settings → Pages** (Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`).

## Updating the projects page

The projects are listed in the `repos` array near the bottom of `projects.html`. To add a repository, add one entry with its name, category (`vision`, `course` or `web`), language, size in KB, first and last commit dates and a short summary; the timeline, filters and counts update themselves.
