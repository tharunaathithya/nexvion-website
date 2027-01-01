# Publishing
1. Buy a domain (nexvion.labs cannot be registered today). This is the one unavoidable yearly cost.
2. Create a free Resend account with the official email address. Create an API key.
3. Push this folder to a GitHub repository.
4. Cloudflare > Workers & Pages > create a Pages project from the repository. Build command `npm run build`, output `dist`.
5. Add variables: SITE_URL=https://YOURDOMAIN, CONTACT_TO=(your Resend account email), RESEND_API_KEY (as a secret). Redeploy.
6. Project > Custom domains: add the domain and follow the DNS steps. HTTPS certificates are automatic. Turn on "Always Use HTTPS".
7. Send a test enquiry from the live site and check inbox and spam.
8. Add the site to Google Search Console and Bing Webmaster Tools and submit /sitemap.xml.

To send from your own domain later: verify it in Resend and set CONTACT_FROM.
Add projects in src/data.ts; add new pages to App.tsx and to the list in scripts/prerender.tsx.
