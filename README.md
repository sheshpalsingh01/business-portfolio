# Orvathread

A static, founder-led AI engineering portfolio built with semantic HTML, CSS, and vanilla JavaScript. Visitors can explore six services, read three demonstration project briefs, and start a project discussion on LinkedIn. The site runs without a database, API key, package installation, or paid service.

## Preview locally

Run these commands from this repository.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). The generated HTML is included in Git, so preview and deployment work directly from the repository root.

## Update the portfolio

| Source | Contents |
| --- | --- |
| `data/business.json` | Brand, contact channels, GitHub profile, description, and canonical site URL |
| `data/projects.json` | Project status, business problem, solution, functionality, case study sections, and optional demo links |
| `data/content.mjs` | Service descriptions, process, and FAQ |
| `scripts/build.mjs` | Shared page templates, homepage composition, navigation, sitemap, and crawler metadata |
| `assets/` | Styles, navigation script, original architecture diagram, favicon, and social preview |
| `CONTENT_TODO.md` | Missing business information and evidence needed for project updates |

After updating content, regenerate the HTML and search metadata with Node.js 18 or later.

```sh
node scripts/build.mjs
```

Commit the source and generated files together. The build writes the homepage, one page per project, the sitemap, and robots.txt. Use a unique lowercase hyphenated slug for each project. When retiring a project, remove its old generated page as well.

Keep optional contact and demo fields empty until the destination is ready. Demo links accept HTTPS URLs. Open each demo as a signed-out visitor before adding it. Update the described implementation, limitations, and evaluation results when project status changes. Replace the social preview image when the brand changes.

## Deploy on GitHub Pages

1. Set `siteUrl` in `data/business.json` to the final HTTPS address, including the repository path for a project site. The current value follows this repository's GitHub remote.
2. Run `node scripts/build.mjs`, review the generated pages locally, then commit and push the site files to `main`.
3. Open the GitHub repository settings, select **Pages**, and choose **Deploy from a branch**. Select **main** and **/(root)**, then save.
4. After the Pages deployment completes, open the address GitHub shows. Test the contact button, a direct case-study URL, and `sitemap.xml`.

The included `.nojekyll` file serves the checked-in static files directly. Project Pages shares a host with other repositories. For host-wide crawler rules, place robots.txt at the host root or use a custom domain. The sitemap can also be submitted directly to search engines.

## Accessibility and behavior

Navigation, content, case studies, and native expandable service and FAQ sections work without JavaScript. JavaScript adds the compact mobile menu and current-section indication. The layout supports keyboard input, visible focus, and reduced motion. All artwork and runtime assets are served locally.
