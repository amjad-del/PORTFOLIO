# Amjad Hajasha M — Developer Portfolio

Responsive portfolio website converted from the **Midnight Vector** Google Stitch design using pure **HTML5**, **CSS3**, **Vanilla JavaScript**, **Supabase**, and **Render**.

## Project Structure

- `index.html` — Semantic HTML5 portfolio markup
- `css/styles.css` — Midnight Vector design tokens, layout, responsive breakpoints, and animations
- `js/config.js` — Supabase URL, anon key, and optional resume PDF URL
- `js/supabase.js` — Vanilla JS PostgREST client for `contact_messages`
- `js/main.js` — Mobile drawer, scrollspy, scroll reveal, resume button, and form handler
- `assets/images/about-visual.png` — Extracted About section visual
- `supabase/schema.sql` — Database table and Row Level Security (RLS) policy
- `render.yaml` — Render Static Site blueprint with security and cache headers

## Supabase Setup

1. Create a project in [Supabase](https://supabase.com).
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql) to create `public.contact_messages` with RLS enabled (`anon` insert-only).
3. Go to **Project Settings → API** and copy your **Project URL** and **anon public key** into [`js/config.js`](js/config.js).
4. *(Optional)* Place your resume PDF at `assets/resume.pdf` and set `RESUME_URL: 'assets/resume.pdf'` in `js/config.js`.

## Render Deployment

1. Push this repository to GitHub or GitLab.
2. In [Render](https://render.com), click **New + → Blueprint** (or **Static Site**).
3. Connect your repository; `render.yaml` will automatically configure:
   - **Build Command:** *(empty)*
   - **Publish Directory:** `.`
   - Security and caching headers.
4. Deploy!
