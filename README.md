# ADR Enterprises Website

Official corporate web application for **ADR Enterprises** — Civil Construction, Layout Development, Electrical Infrastructure Contracting, and Electrical & Industrial Products Supply.

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Animations:** Motion (`motion/react`)
- **Icons:** Hugeicons (`@hugeicons/react`) & inline vector UI icons
- **Fonts:** Google Fonts (`Plus Jakarta Sans`, `Playfair Display`)

## Local Setup

1. Install dependencies cleanly from the lockfile:

```bash
npm ci
```

2. Configure environment variables:

```bash
cp .env.example .env.local
```

Set `VITE_ENQUIRY_ENDPOINT` in `.env.local` (or in your hosting platform settings) to a verified HTTPS/API endpoint that accepts JSON `POST` requests and routes enquiries to `project.adrenterprise@gmail.com` / `salesadrenterprises@gmail.com`. Without this variable set, online form submission reports that endpoint setup is pending and provides direct `mailto:` / phone links rather than simulating success.

3. Start the local development server:

```bash
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

- Output directory: `dist/`
- Hosting configuration: `vercel.json` (SPA fallback rewrite and baseline HTTP security headers)

## Pre-Launch Domain Checklist

Once the final production domain and enquiry backend are ready:

1. Set `VITE_ENQUIRY_ENDPOINT` in the hosting environment and test an end-to-end form submission.
2. Add `<link rel="canonical" href="https://YOUR-CONFIRMED-DOMAIN/" />` and `og:url` / JSON-LD `url` in `index.html`.
3. Update `public/sitemap.xml` and uncomment `Sitemap:` in `public/robots.txt` with the confirmed HTTPS domain.
4. Ensure HTTPS redirection is enabled on the hosting platform.
