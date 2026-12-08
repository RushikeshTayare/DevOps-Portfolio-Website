# DevOps Portfolio Website

A responsive, static portfolio for **Rushikesh Tushar Tayare**, built with HTML, CSS, and vanilla JavaScript. It presents an about section, selected projects, technical toolkit, resume, and contact links.

**Live website:** [https://rushikeshtayare.in](https://rushikeshtayare.in)  
**GitHub repository:** [RushikeshTayare/DevOps-Portfolio-Website](https://github.com/RushikeshTayare/DevOps-Portfolio-Website)

## Contents

- [Features](#features)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Run locally](#run-locally)
- [GitHub Pages workflow](#github-pages-workflow)
- [Custom domain](#custom-domain)
- [Updating portfolio content](#updating-portfolio-content)
- [Accessibility, privacy, and security](#accessibility-privacy-and-security)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## Features

- Responsive portfolio for desktop, tablet, and mobile
- Sections for introduction, about, projects, skills/toolkit, resume, and contact
- Project cards linking to GitHub repositories and a LinkedIn project post
- Separate `resume.html` page
- Mobile navigation, active-section highlighting, scroll progress, and live clock
- Keyboard skip link, accessible navigation labels, and reduced-motion support
- SEO description, canonical URL, Open Graph metadata, sitemap, and custom domain
- No framework, package manager, build step, backend, or server-side dependencies

## Architecture

This is a static client-side website. GitHub Pages serves the repository files; the browser renders the HTML and CSS and runs the JavaScript. There is no API or database.

```mermaid
flowchart LR
  Visitor[Visitor browser] -->|HTTPS| DNS[Custom domain: rushikeshtayare.in]
  DNS --> Pages[GitHub Pages]
  Pages --> Site[Static files from repository root]
  Site --> HTML[index.html and resume.html]
  Site --> CSS[style.css and portfolio.css]
  Site --> JS[script.js]
  JS --> UI[Navigation, scroll effects, live clock]
  Site -. external assets .-> External[Google Fonts, GitHub avatar, Devicon CDN]
```

The custom-domain DNS is managed outside this repository. The `CNAME` file records the domain used by GitHub Pages.

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       └── static.yml       # Publishes the static site to GitHub Pages
├── index.html               # Main portfolio page and metadata
├── resume.html              # Separate resume page
├── style.css                # Shared layout and responsive styling
├── portfolio.css            # Portfolio-specific styling and effects
├── script.js                # Navigation and browser-side interactions
├── favicon.png              # PNG browser and Apple touch icon
├── favicon.svg              # SVG favicon asset
├── CNAME                    # GitHub Pages custom domain
├── sitemap.xml              # Search-engine sitemap
├── LICENSE                  # MIT License
└── README.md
```

## Run locally

No dependencies or build tools are needed. You can open `index.html` directly in a browser, or serve the repository directory over HTTP.

With Python installed:

```bash
python -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). Stop the local server with `Ctrl+C`.

The site can still render without external assets, but its selected fonts, profile photo, and technology icons load from external providers and need an internet connection.

## GitHub Pages workflow

The workflow is [`.github/workflows/static.yml`](.github/workflows/static.yml), named **Deploy static site to GitHub Pages**.

### Triggers

- A push to the `main` branch
- A manual run from **Actions → Deploy static site to GitHub Pages → Run workflow**

Pull requests do not trigger this workflow as currently written.

### Deployment steps

1. GitHub Actions checks out the repository.
2. The workflow configures GitHub Pages.
3. It uploads the repository root (`.`) as the Pages artifact.
4. GitHub deploys that artifact to the configured Pages site.

There is no compile, test, or package-install step because the site is plain HTML, CSS, and JavaScript. This workflow deploys the site; it does not build or deploy a container.

The workflow grants `contents: read`, `pages: write`, and `id-token: write` permissions for checkout and Pages deployment. A `pages` concurrency group cancels an in-progress deployment when a newer one starts.

### Enable Pages

In the repository settings, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The workflow run appears in the repository's **Actions** tab; check its deploy job if a change does not appear online.

## Custom domain

This repository includes a `CNAME` file containing `rushikeshtayare.in`, and the site metadata uses `https://rushikeshtayare.in/` as its canonical URL.

For the custom domain to work, the domain's DNS records must point to GitHub Pages and the domain must be configured under **Settings → Pages**. DNS records are managed at the domain provider, not in this repository. Enable HTTPS in the Pages settings when the domain is verified and the option is available.

The default project Pages address may also be available at:

`https://RushikeshTayare.github.io/DevOps-Portfolio-Website/`

The custom domain is the canonical address configured by this project.

## Updating portfolio content

- Edit `index.html` to update the introduction, about text, project cards, skills, education, resume link, or contact links.
- Edit `resume.html` to update the separate resume page.
- Edit `style.css` or `portfolio.css` for layout, responsive behavior, and visual styling.
- Edit `script.js` for the mobile menu, live clock, scroll indicator, and section reveal behavior.
- Update `sitemap.xml` and canonical/Open Graph metadata in `index.html` if the public domain changes.
- Check that project links point to public, correct destinations before publishing.

Publish changes by pushing to `main`. The GitHub Actions workflow will upload the repository root and deploy it to Pages.

## Accessibility, privacy, and security

- The site is public. Any text, contact details, or links added to it are visible to visitors and search engines.
- Do not add passwords, access tokens, private keys, or other secrets to the portfolio.
- There is no form submission or server-side data collection in the current site. Contact is provided through external profile links.
- External fonts, the profile photo, and technology icons can reveal a visitor's network request to those providers.
- The page includes a skip link, responsive navigation labels, descriptive image alternatives, and reduced-motion styling. Keep these when changing the page.
- The workflow needs Pages deployment permissions; do not add broader permissions unless a deployment feature requires them.

## Troubleshooting

| Issue | What to check |
|---|---|
| Latest changes are not visible | Confirm the latest Actions deployment succeeded, then hard-refresh the browser and check for cached content |
| Custom domain does not open | Check the `CNAME` file, **Settings → Pages** custom-domain setting, and DNS records at the domain provider |
| HTTPS is unavailable | Confirm the custom domain is verified and HTTPS is enabled in Pages settings |
| Fonts, avatar, or icons are missing | Check the visitor's internet connection and the external provider URLs; core page content is hosted locally |
| A link opens the wrong destination | Review the relevant `href` in `index.html` or `resume.html` and push the correction to `main` |

## License

This project is available under the [MIT License](LICENSE).
