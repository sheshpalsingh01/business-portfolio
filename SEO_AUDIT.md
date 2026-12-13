# SEO implementation and local audit

**13 December 2026.** Tested the generated static site under the same `/business-portfolio/` prefix used by its configured GitHub Pages address.

## Architecture and search intent

The previous site offered one homepage and three project briefs. Six services now have distinct, directly accessible pages. The service directory helps visitors choose an offering. Solutions groups projects by business task. Case studies organizes the same evidence by evaluation question. The three existing case-study URLs and original homepage section anchors still resolve.

| Service route under `services/` | Primary buyer intent |
| --- | --- |
| `ai-agent-development/` | Commission a custom agent for a bounded task with approved tools. |
| `n8n-workflow-automation/` | Hire a developer to automate handoffs across existing systems with n8n. |
| `ai-voice-calling-agents/` | Scope a calling agent for booking, intake, or consent-based follow-up. |
| `rag-development/` | Build a permission-aware assistant for internal knowledge. |
| `ai-customer-support-automation/` | Automate recurring requests while preserving specialist escalation. |
| `custom-ai-engineering/` | Integrate, deploy, evaluate, and maintain an AI component in an existing system. |

These intents are editorial hypotheses for English-speaking business buyers. Search volumes, rankings, and inquiry rates require real data. Two original articles address practical failure decisions in n8n onboarding and voice appointment booking.

## Crawl, metadata, and structured data

- **18 indexable pages** comprise the homepage, six directories or business pages, six service pages, three case studies, and two articles. Each page has one H1, a unique title and description, a self-canonical, Open Graph tags, and social card metadata.
- The local checker verified 638 internal references across these pages and the custom 404 document. Every indexable page was reachable from the homepage through standard anchors. Fragment destinations and local assets resolved.
- The sitemap contained exactly the 18 canonical URLs. The custom 404 was excluded and marked noindex. All indexable pages were free of noindex.
- JSON-LD graphs parsed on every indexable page. Checks covered 18 Organization nodes sharing one identity, one WebSite, six Service nodes, 17 BreadcrumbList nodes, and two Article nodes. Breadcrumb positions and URLs resolved, as did the service provider and article page relationships.
- Isolated rebuilds under a root URL and a two-directory URL both passed the same checks with a test verification token. The actual production configuration contains no test token.
- Crawl and content checks used the generated HTML. The voice service content and navigation also remained available with JavaScript disabled in Chromium.

The local schema checks verify syntax and selected semantic relationships. An owner can submit the deployed pages to Google’s Rich Results Test for its supported features. See SEO_SETUP.md for that workflow.

## Mobile performance and accessibility

Lighthouse **13.8.0**, headless Chromium, default mobile simulated throttling, local loopback preview. One navigation run per representative page. Scores are out of 100. LCP is in seconds and total blocking time (TBT) is in milliseconds.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage | 100 | 100 | 100 | 100 | 1.43 | 0 | 11 |
| n8n workflow automation | 100 | 100 | 100 | 100 | 0.91 | 0 | 0 |
| AI voice and calling agents | 100 | 100 | 100 | 100 | 0.91 | 0 | 0 |
| Voice booking article | 100 | 100 | 100 | 100 | 0.91 | 0 | 0 |
| Contact | 100 | 100 | 100 | 100 | 0.91 | 0 | 0 |

LCP and CLS met the requested thresholds in these lab runs. Field INP and real-user Core Web Vitals remain unmeasured. Lighthouse TBT describes main-thread blocking during load. Production delivery, devices, and user interactions can change the results.

Chromium loaded all 18 pages at **320, 390, 810, 1024, and 1440 pixels** without horizontal overflow. Keyboard checks covered opening and dismissing the mobile menu and expanding a service FAQ. The service-directory-to-contact journey resolved to the supplied LinkedIn address. No browser console or page errors appeared during the page and interaction checks. A simulated nested missing route returned 404 and loaded its branding correctly.

All runtime assets are local. The shared navigation script is 979 bytes before compression. The architecture illustration and small icons use vector graphics with explicit image dimensions. The homepage hero is loaded eagerly. No photographic gallery or below-the-fold content image requires an additional raster format. The larger PNG is referenced for social previews.

## Reproduce the checks

1. Run `node scripts/build.mjs` and `python3 scripts/check_site.py` from the repository.
2. Serve the parent of the checkout with `python3 -m http.server 8000 --bind 127.0.0.1`. Open the site's directory URL to exercise repository-prefix behavior.
3. In Chromium DevTools, run **Lighthouse → Navigation → Mobile** for the pages in the table, with the four listed categories selected. The automated audit used temporary test tools outside the repository.
4. After deployment, repeat on the public HTTPS URLs and inspect a genuinely missing URL. The local test server simulated GitHub Pages' custom error response.

## Launch status

The site has a configured LinkedIn inquiry link. LinkedIn returned HTTP 999 to an anonymous automated request, so profile visibility and messaging eligibility require an account-level check. There is no booking endpoint, public inquiry email, or external demo URL configured. All three linked projects disclose their development status. Deployment, Search Console ownership verification, sitemap submission, and field measurements remain open.
