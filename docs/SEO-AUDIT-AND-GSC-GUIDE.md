# QUASAR AUTOMATION — Google Search Console & Production SEO Guide

## 1. Production Environment Variables
Set these in your hosting environment (e.g., Vercel / Node server) before launch:
- `NEXT_PUBLIC_SITE_URL=https://quasarautomation.in` (replace with the verified live domain)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX` (optional GA4 property ID)
- `MONGODB_URI=...` (optional MongoDB connection string for storing enquiries)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (optional SMTP credentials for instant enquiry email alerts)

## 2. Google Search Console Setup (Manual Steps After Deployment)
1. **Domain Property Verification (Recommended):**
   - Open Google Search Console → **Add Property** → **Domain**.
   - Enter your live domain (without `https://`).
   - Copy the TXT DNS record provided by Google and add it in your domain registrar's DNS settings.
   - Wait for DNS propagation and click **Verify**.
2. **URL-Prefix Verification (Alternative):**
   - Add `https://your-domain/` under **URL prefix**.
   - Verify via DNS TXT, HTML file upload to `public/`, or Google Analytics / Tag Manager ownership.
3. **Sitemap Submission:**
   - In Search Console → **Sitemaps**, submit `sitemap.xml`.
   - Confirm all 7 canonical routes (`/`, `/about`, `/services`, `/machinery`, `/quality`, `/team`, `/contact`) are discovered.
4. **URL Inspection & Indexing:**
   - Use **URL Inspection** on `/` and `/machinery` to verify Googlebot renders the SSR HTML, canonical URL, and JSON-LD structured data cleanly.
   - Request indexing after initial production launch.
5. **Monitoring & Troubleshooting:**
   - Check **Pages (Indexing)** for any 4xx/5xx or unintended redirects.
   - Monitor **Core Web Vitals** (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1) and **Search Performance** queries over time.

## 3. Google Business Profile Guidance (Local SEO)
- Ensure your Google Business Profile NAP matches the website footer and `/contact` page verbatim:
  - **Business Name:** QUASAR AUTOMATION
  - **Address:** SF No. 233/7B, SM Nagar, Site No. 62, Sri Mahalakshmipuram, Industrial Area, N.G.G.O. Colony, Coimbatore – 641022, Tamil Nadu, India
  - **Phones:** +91 63809 55499, +91 77081 12689
  - **Email:** quasarautomation0731@gmail.com
- Add actual shop-floor photographs (matching the company profile) and verify operating hours directly with the proprietor before publishing.
