# WebByFarhan — 3D Studio Website

A responsive React + Vite portfolio/template storefront with a Three.js hero object, animated interactions, Supabase Auth, Postgres and Storage.

## 1. Configure Supabase

The project is preconfigured with the existing WebByFarhan project URL and publishable key in `.env.example`. Copy it to `.env`:

```bash
cp .env.example .env
```

The publishable key is intended for browser use. Never add a Supabase service-role or secret key to this project.

Expected existing public tables and columns:
- `banners`: `id, headline, subheadline, media_type, media_url, cta_label, cta_url, sort_order, active, created_at`
- `categories`: `id, name, slug, sort_order, active, created_at`
- `templates`: `id, title, slug, category_id, description, price_from, preview_image, demo_url, features, featured, active, created_at, updated_at`
- `enquiries`: `id, name, email, phone, question, source, status, created_at`
- `site_settings`: `key, value, updated_at`

Storage bucket: `webbyfarhan-media` (public). The admin upload helper copies the public asset URL for pasting into a banner or template record.

## 2. Admin access

Open `/admin.html`. Enter username `mrkhan` and the password belonging to the Supabase Auth user `insighterfarhan@gmail.com`. The app maps `mrkhan` to that email for sign-in, then checks the trusted `app_metadata.role === 'admin'` claim. The account's app metadata has been assigned `role=admin` and `username=mrkhan` in the connected Supabase project. Sign out/in after role assignment so the refreshed JWT contains the claim.

The admin route is not linked from the public website and has `noindex,nofollow`. A hidden URL is not a security boundary: the dashboard is protected by Supabase Auth and the existing RLS policies.

## 3. Run locally (Termux / Android)

Install Node.js in Termux, then:

```bash
pkg update -y
pkg install nodejs-lts unzip -y
cd ~/storage/downloads
unzip -o WebByFarhan-3D-Supabase.zip -d ~/projects/WebByFarhan
cd ~/projects/WebByFarhan
npm install
cp .env.example .env
npm run dev -- --host 0.0.0.0
```

Open `http://localhost:5173` on the phone. Admin: `http://localhost:5173/admin.html`.

## 4. Build and deploy

```bash
npm run build
```

Deploy the complete `dist/` folder to a static host. Ensure the host serves `admin.html` as a real built entry and supports SPA fallback for `/`. Vite builds both `index.html` and `admin.html` as entry points.

## 5. Branding and content

- Replace `public/logo.png` with your own transparent logo (keep the exact filename).
- Add active banners/categories/templates through the admin dashboard.
- For a video banner, choose media type `video` and paste the public Storage URL in Media URL. The hero video is autoplaying, looping and muted by default; visitors can toggle sound.
- Add template preview images and demo URLs in the template manager.

## Notes

- The home page has polished fallback content so it is not blank before you add database rows.
- Public enquiries are inserted into `enquiries` and opened as a prefilled WhatsApp message to `+91 8849668317`.
- The existing database policies should allow public reads of active content and public insertion of new enquiries. Admin writes depend on the existing admin RLS policies.
