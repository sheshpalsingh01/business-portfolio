# Search setup and launch

The production address is set in `data/business.json`. Its current value is `https://sheshpalsingh01.github.io/business-portfolio/`. Search Console ownership, sitemap submission, and indexing are owner actions.

## 1. Publish and check the public site

1. Set `siteUrl` to the final HTTPS site directory. Include the repository path on GitHub project Pages.
2. From the repository root, run `node scripts/build.mjs` followed by `python3 scripts/check_site.py`. Commit the sources and generated files, then push to the intended publishing branch.
3. In the repository, open **Settings → Pages**. For this layout choose **Deploy from a branch**, **main**, and **/(root)**. Wait for the Pages deployment to finish.
4. Open the homepage, `services/n8n-workflow-automation/`, an article, and `sitemap.xml` from the published address. View the original page source and confirm the canonical starts with the final address.
5. Open an invented nested URL. Confirm an HTTP 404 response with the custom page and a functioning home link.
6. Follow the discovery CTA through the contact page. From an appropriate LinkedIn account, confirm the intended founder profile opens and the intended audience has a message or connection option. LinkedIn can require sign-in or restrict messaging by account. Add an approved email for a direct alternative.

The site's robots.txt allows crawling and names the sitemap. Crawlers read robots.txt from the origin root. On repository-based Pages, check the account-level `/robots.txt` for restrictions and submit the project sitemap explicitly. On a custom domain hosted at the root, the generated file occupies the correct location. [Google’s robots.txt location rules](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)

## 2. Verify ownership

1. Sign in to Google Search Console with the account that should own the property. Choose **Add property → URL prefix**.
2. Enter the exact HTTPS site directory including the trailing slash and repository path.
3. Choose **HTML tag**. Copy the value of the tag’s `content` attribute into `googleSiteVerification` in `data/business.json`. The field accepts the token alone.
4. Rebuild, validate, and deploy. Open the live homepage source and find the matching `google-site-verification` tag in the head.
5. Return to Search Console and select **Verify**. Keep the tag in subsequent builds. For a custom domain you control, a Domain property can instead use the DNS record Google provides. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)

## 3. Submit and inspect

1. In the verified property, open **Sitemaps → Add a new sitemap**. Enter `sitemap.xml` if the interface supplies the full property prefix, or enter the full sitemap URL when requested. Submit and check the read status. [Sitemaps report](https://support.google.com/webmasters/answer/7451001)
2. Paste the full homepage URL into **URL inspection**, then choose **Test live URL**. Check crawl access, response status, and the rendered page. Repeat for a service, a case study, and an article. Use **Request indexing** for a small number of priority pages after correcting any failures. [URL inspection](https://support.google.com/webmasters/answer/9012289)
3. Once crawled, compare the declared and Google-selected canonical. In **Page indexing**, inspect reasons for excluded URLs. Confirm the custom 404 stays outside the sitemap.
4. Use the Schema Markup Validator for vocabulary and graph structure. Use the Rich Results Test for supported Google features such as Article and Breadcrumb. Service markup describes an offering. Google’s supported feature gallery determines eligibility for search enhancements. [Schema validator](https://validator.schema.org/) · [Rich Results Test](https://search.google.com/test/rich-results) · [Google search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)

## 4. Monitor after launch

In **Performance → Search results**, review clicks, impressions, CTR, and average position by query, page, country, and device. Compare equivalent periods once enough data accumulates. Start with the six service intents in SEO_AUDIT.md and adjust copy when actual queries reveal a mismatch.

Review the Core Web Vitals report when field data is available. Check mobile and desktop separately at the 75th percentile. Targets are LCP at or below 2.5 seconds, INP at or below 200 milliseconds, and CLS at or below 0.1. Small sites may have insufficient field data. Local Lighthouse testing provides a repeatable lab baseline. [Core Web Vitals](https://web.dev/articles/vitals)

Track qualified inquiries separately by asking prospects which page or search brought them in. Search Console measures search activity. There is no tracking script or CRM connection in this site.
