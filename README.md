<<<<<<< HEAD
# DevOps Portfolio Website

A responsive, static portfolio website for **Rushikesh Tayare**, built with HTML, CSS, and vanilla JavaScript. It is designed for GitHub Pages and requires no build tools, package manager, or server-side code.

## Preview

The intended GitHub Pages address is:

**https://RushikeshTayare.github.io/DevOps-Portfolio-Website/**

That address works when this repository is named `RushikeshTayare.github.io` (GitHub Pages user site). If you choose a different repository name, GitHub Pages uses `https://RushikeshTayare.github.io/DevOps-Portfolio-Website/` instead.

## Features

- Responsive layout for desktop, tablet, and mobile
- About, toolkit, GitHub projects, and contact sections
- Accessible mobile navigation and reduced-motion support
- Responsive project cards linking to GitHub repositories and a LinkedIn project
- GitHub profile photo and GitHub and LinkedIn profile links
- No framework, build step, or dependencies
- MIT licensed

## Repository structure

```text
devops-portfolio-website/
├── index.html       # Page content and metadata
├── style.css        # Base responsive styling
├── portfolio.css    # Portfolio and project-card styling
├── favicon.svg      # Browser tab icon
├── script.js        # Mobile navigation and current year
├── README.md        # Setup, publishing, and maintenance guide
├── LICENSE          # MIT License
└── .gitignore       # Common local/editor files to ignore
```

## Run locally

The site is static. Open `index.html` in a browser, or serve the folder with any simple local web server. No installation is required.

## Publish to GitHub Pages

### 1. Create the repository

On GitHub, create a **public** repository named exactly `RushikeshTayare.github.io` for the short user-site URL above. Leave “Add a README” unchecked because this project already includes one. Alternatively, choose a project name such as `devops-portfolio-website`; its Pages URL will include that repository name.

### 2. Put the project files in a local folder

Unzip this download. In PowerShell, change into the extracted `devops-portfolio-website` folder. In Git Bash or macOS/Linux Terminal, use the equivalent `cd` command.

### 3. Initialize Git and publish

Replace `REPOSITORY-NAME` with `RushikeshTayare.github.io` or your chosen repository name. These commands publish the current folder to the `main` branch:

```bash
git init
git branch -M main
git add .
git commit -m "Create DevOps portfolio website"
git remote add origin https://github.com/RushikeshTayare/DevOps-Portfolio-Website.git
git push origin main
```

GitHub may ask you to authenticate in a browser or through your configured Git credential manager. Never put a password, access token, or other secret in the repository or in a Git remote URL.

If you already initialized a repository, skip `git init`, `git branch -M main`, and `git remote add origin ...`. If `origin` is already set, inspect it with `git remote -v` and update it with `git remote set-url origin https://github.com/RushikeshTayare/REPOSITORY-NAME.git` if needed.

### 4. Enable Pages

In the repository on GitHub, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. GitHub Pages publishes the files from that branch and folder. The site address appears in the Pages settings when deployment is ready. [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Maintain the repository

After editing the site, review and publish the changes:

```bash
git status
git diff
git add index.html styles.css script.js README.md
git commit -m "Update portfolio content"
git push
```

Use `git add .` instead when you intentionally want to include all new and changed files. Check the **Actions** tab on GitHub if a Pages deployment does not complete.

## Portfolio content

- Project cards in `index.html` represent the public repositories on the `RushikeshTayare` GitHub profile. Update the cards when adding repositories or changing project details.
- The profile photo is loaded from the public GitHub avatar URL. It requires an internet connection.
- GitHub and LinkedIn links point to the profiles supplied for this portfolio. No email address or other personal contact details are published.
- Google Fonts are loaded from Google Fonts when a visitor has internet access. The site remains usable if those fonts cannot load.
- Avoid publishing passwords, access tokens, private keys, or other secrets. GitHub Pages websites are publicly accessible.

## License

This project is available under the MIT License. See [LICENSE](LICENSE).
=======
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
>>>>>>> 1bbf9be2d13abe79592eb6e03afd5c0db8aaac12
