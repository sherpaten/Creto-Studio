# Creto Studio — growth launch checks

## Technical verification
- Run the production build and the smoke check: `node scripts/check-public-site.mjs https://cretostudio.com`.
- Browser-check at 390, 768, 1280 and 1920 CSS pixels: navigation drawer focus, visible form labels, filter buttons, estimator package/region changes, contact prefill, policy links, cookie reject/accept/revoke, animation pause/resume and reduced-motion behavior.
- Submit a labelled, owner-authorised test enquiry and verify delivery at the business inbox. Do not treat HTTP or browser success alone as mailbox delivery.
- Run mobile and desktop Lighthouse/PageSpeed tests; record LCP, INP, CLS and scores. Compare with field data in Search Console when available.

## Analytics
The website only pushes `project_estimate_continue` and `project_enquiry_success` after the visitor has allowed optional tracking. Events contain no personal form data. Configure matching GTM custom event triggers and GA4 events; mark successful enquiry as a key event. Verify in Tag Assistant and GA4 DebugView after confirming the container's complete tag inventory. Rejection and revocation should suppress optional tags on subsequent loads. Do not count estimator continuation as a submitted lead.

## Organic search
Verify the domain property in Google Search Console, submit https://cretostudio.com/sitemap.xml and inspect the homepage, services, resource indexes, estimator and key articles. Monitor clicks, impressions, query and page performance weekly; track enquiries by consented analytics separately. See https://developers.google.com/search/docs/monitor-debug/search-console-start/.

Initial search intent map (not measured search volumes):
- Website development in Nepal / website cost in Nepal → web-development, packages, website-cost-nepal
- E-commerce website development / online store launch → ecommerce, retail-ecommerce, ecommerce-launch-checklist
- Mobile app development Nepal → mobile-app-development
- AI automation for small businesses / custom software → ai-software, ai-automation-for-small-business
- SEO services Nepal / business website SEO → digital-marketing, seo-foundations-for-business-websites
- Restaurant website and membership solutions → hospitality, riptides-membership

Public competitor examples reviewed: https://www.rahaar.com/pricing and https://sigmanepal.com/pricing. They publish scope/price information; compare deliverables rather than matching advertised prices. Validate keyword volumes and competitive difficulty with actual research data before changing strategy.

## Business credibility
Obtain written client approval for testimonials, logos and additional case-study evidence. Confirm legal business name, registration number, tax information, address, policy wording and contract terms. Do not present invented credentials, testimonials or business results. Existing case studies distinguish published examples and actual client work.

## Ongoing content
Update existing guides when package pricing or service scope changes. Prioritise useful customer questions over volume. Publish new content only when it adds specific expertise or genuine evidence.
