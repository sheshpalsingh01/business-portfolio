# Content still needed

| Item | Current behavior | Update |
| --- | --- | --- |
| Inquiry email | Project inquiries use the supplied LinkedIn profile. | Add the approved public inbox to `email` in `data/business.json`. |
| Optional booking page | Booking links appear only when configured. | Add a working HTTPS appointment URL to `bookingUrl` if desired. |
| Domain and brand | Orvathread is the selected name. The site uses the repository's GitHub Pages address. | Confirm name clearance in intended markets and register a domain before announcing a custom address. Update `siteUrl` when hosting changes. |
| Demo links and recordings | All three projects are marked in development. Each has a design brief for a planned synthetic-data demonstration. | Add a verified live URL or video URL per project when ready. |
| Implementation and evaluation | Pages describe proposed workflows and evaluation criteria. | Record implemented features, test data provenance, observed results, and limitations after testing. |
| Customer case studies | Only demonstration project briefs are included. | Add customer results only with permission and supporting evidence. |

The exact-name web search on 13 December 2026 returned no matches for Orvathread. The Verisign .com registry returned HTTP 404 for orvathread.com. This was a point-in-time check. Domain purchase and legal clearance are outstanding.

Regenerate all pages after editing content with `node scripts/build.mjs`.

## Search and conversion follow-up

- Add the Search Console HTML verification token to `googleSiteVerification` when the owner creates the URL-prefix property. Follow SEO_SETUP.md to deploy, verify, submit the sitemap, and inspect production URLs.
- Test the configured LinkedIn contact path using a prospective visitor’s account. The destination rejected anonymous automated validation with HTTP 999. A public inquiry email would give visitors another way to reach the studio.
- Gather real query and inquiry data before revising the initial service intents. The n8n retry and voice booking guides are available now. Additional RAG, ROI, and human-review articles can follow when original examples are ready.
- Before a voice pilot, establish the actual supported providers, languages, call destinations, consent process, escalation coverage, retention policy, and usage costs with the customer. Current pages describe design options.
