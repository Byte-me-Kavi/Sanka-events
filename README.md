# SANKA website (Snehaye Nagaraya)

Next.js 16 (App Router) site for SANKA: the concert story, services, enquiry form, and a private admin area for ticket and budget reporting.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build; run this before every deploy
npm start        # serve the production build
```

## Where to edit content

Almost everything that changes lives in [app/content.ts](app/content.ts):

- `contact`: phone, WhatsApp number (digits only, with country code), email, Facebook page.
- `editions`: one entry per concert (date, venue, lineup, poster, story, photos).
- `voices`: the artists shown on the home page.
- `services`: the services list.

Photos go in `public/images/nights/<night>/NN.jpg`. Add the file, then list it in the `shots()` call for that night.

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live domain, e.g. `https://sanka.lk`. Used for the sitemap, share previews and structured data. If unset on Vercel, the Vercel production URL is used. |
| Supabase keys | Needed only for `/admin`. See `lib/supabase` and `supabase/migrations`. Never commit them; set them in Vercel project settings. |

## Deploying (Vercel)

1. Push to the GitHub repo; Vercel builds each push.
2. Set the environment variables above in Project Settings.
3. Add the custom domain in Project Settings, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console.

## Built in

- `/sitemap.xml`, `/robots.txt` (blocks `/admin`), canonical link, Open Graph share image, JSON-LD for the organisation and every concert.
- Floating WhatsApp button on public pages; the enquiry form opens WhatsApp or email with the details prefilled.
- Security headers on every page; stricter ones on `/admin`.
- Custom 404 and error pages.
- Images served as AVIF/WebP with a 30-day cache.
