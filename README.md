# Lighthouse Labs Web

Standalone Next.js frontend for the Lighthouse Labs starter.

## Local setup
1. Add the local hostname to `/etc/hosts`:
   ```txt
   127.0.0.1 lighthouse-labs.local
   ```
2. In the backend repo, run:
   ```bash
   python manage.py runserver 8000
   ```
3. In this frontend repo, copy `.env.example` to `.env.local` and keep:
   ```bash
   NEXT_PUBLIC_API_BASE=http://localhost:8000/api
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```
5. Open:
   - `http://lighthouse-labs.local:3000/`
   - `http://lighthouse-labs.local:3000/fr/about`

## Routes
- `/`
- `/about`
- `/studios`
- `/film-projects`
- `/cinema`
- `/contact`

Locale-prefixed variants `/en/...` and `/fr/...` are supported through middleware.
