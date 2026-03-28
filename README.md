# Lighthouse Labs Web

Public frontend for Lighthouse Labs, built with Next.js and fed by the Django/Wagtail CMS API.

## Stack
- Next.js 16
- React 19
- Server-rendered API fetches from the Lighthouse Labs CMS

## Local setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local`.
3. Set:
   ```bash
   NEXT_PUBLIC_API_BASE=http://localhost:8000/api
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```

## Production deployment

Production is designed for Vercel.

Required Vercel environment variable:
```bash
NEXT_PUBLIC_API_BASE=https://cms.lighthouse-labs.be/api
```

Recommended domain layout:
- `lighthouse-labs.be` -> Vercel project
- `www.lighthouse-labs.be` -> redirect to `lighthouse-labs.be`

Suggested production flow:
1. Push the repo to GitHub.
2. Import the repo into Vercel.
3. Add `NEXT_PUBLIC_API_BASE` in Vercel project settings.
4. Add the custom domain `lighthouse-labs.be`.
5. Add `www.lighthouse-labs.be` as a redirect to the apex domain.
6. Verify the site against the live CMS before DNS cutover.

## Verification
- `npm run lint`
- `npm run build`
- Confirm these routes load against the production CMS:
  - `/`
  - `/about`
  - `/spaces`
  - `/projects`
  - `/contact`
  - `/projects/[slug]`
  - `/people/[slug]`
