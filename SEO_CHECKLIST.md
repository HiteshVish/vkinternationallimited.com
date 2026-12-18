# SEO checklist

## Done
- Unique titles, descriptions, canonical URLs, Open Graph (en_HK), and Twitter cards
- Title template: `%s | VK International Limited`
- metadataBase uses `NEXT_PUBLIC_SITE_URL`, otherwise the production domain, or localhost in development
- `sitemap.ts`, `robots.ts`, `manifest.ts`, root `opengraph-image.tsx`
- Non-production hosts (`VERCEL_ENV` is not `production`) are `noindex` and disallowed in robots
- JSON-LD: Organization/ProfessionalService, WebSite, WebPage, BreadcrumbList, Service, FAQPage
- Local pages: `/hong-kong-it-support`, `/tsim-sha-tsui-it-support`, `/kowloon-it-support`, `/india-it-support`
- NAP in the footer and contact page, phone `tel:` links, address linked to Google Maps, lazy map iframe
- Server-rendered FAQ answers on the services and area pages
- `public/llms.txt` and `public/llms-full.txt`
- AI crawlers allowed in production robots. CCBot is not mentioned until you decide
- GA4 and click events only when `NEXT_PUBLIC_GA_ID` is set
- Search Console and Bing verification meta only when the env vars are set
- Security headers, trailingSlash false, image AVIF/WebP, font display swap

## Audit findings that were fixed
- Titles were short and duplicated the brand poorly
- No canonical, sitemap, robots, or manifest
- FAQ answers were removed from the DOM until the accordion opened
- No local landing pages
- Address omitted Kowloon
- Social profile URLs were never real links in the code

## Still true, not changed into fake facts
- Several project names and counts are marked [CONFIRM]
- Home and about photos are still placeholders
- Projects list is a client page; the text is still in the server payload

## [CONFIRM] before you treat the site as finished
- Opening hours (not put in schema)
- Latitude and longitude (not put in schema)
- Google Business Profile URL (not in sameAs)
- Instagram, YouTube, and Facebook URLs (none are stored in the code)
- Whether the first call is free, and any response-time promise
- Blaze Consultancy and other draft client names
- Legal wording on the terms section
- CCBot: allow, or block, in `src/app/robots.ts`
- zh-HK pages. hreflang currently lists en-HK only
- Set `ENABLE_VERCEL_REDIRECT=true` only after the real domain is connected
- `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`
- A cookie notice was not added, so the layout stays the same. Add one if legal review says GA4 needs it

## Phase 2
- Seven service pages under `/services/[slug]`, with FAQ, Service, and breadcrumb schema, linked from Services and the footer
- Six guides under `/blog`, English and Traditional Chinese, with Article schema and dates in the sitemap
- `/zh-hk` pages, hreflang `en-HK`, `zh-HK`, and `x-default`, and a language switcher
- About: who we are (names [CONFIRM]), how we work, partners limited to what is already named, reviews and video only if `src/data/trust.ts` has real entries
- `/privacy` and `/terms`, linked in the footer. Legal wording is [CONFIRM]
- Lite YouTube embed renders only when a real video URL is added
- Related links and service-area links on service, guide, and project pages
- Sitemap `lastModified` uses 2026-12-18 or the content date, not the build clock
- Page fade is CSS. The below-fold homepage reveal loads in a separate chunk
- GA4 also records outbound clicks and scroll depth on service pages. Clarity loads only if `NEXT_PUBLIC_CLARITY_ID` is set
- The `*.vercel.app` redirect to the primary domain runs only when `ENABLE_VERCEL_REDIRECT=true`. Indexing runs only when `VERCEL_ENV=production` and `ALLOW_INDEXING=true`. Both stay off during review. Set both on launch. Old URLs are an empty list until you confirm them

## Off-site (not coded)
- Google Business Profile: category IT services or computer support, then verify the Chevalier House address
- Bing Places and Apple Business Connect
- Submit the sitemap in Search Console and Bing Webmaster Tools
- Use the same name, address, and phone on Yellow Pages HK, HKTDC, Cybo, Hotfrog HK, and other Hong Kong listings
- LinkedIn company page
- Ask real clients for Google reviews. Do not add review markup until those reviews exist on the site
- Links from client sites, partners, and MSP Professionals
