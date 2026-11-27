# AK store (Pure Khaddar House)

React + Vite website for AK, with an admin panel at `/#admin`.
This is a separate project from KhaddarCity: its own Supabase project, its own Vercel project.
Products, categories, orders and photos are saved online in **Supabase**.

## One-time setup

### 1. Supabase (database)
1. Open your project on supabase.com.
2. **SQL Editor → New query**: paste everything from `supabase/setup.sql`.
   Change `YOUR-EMAIL@example.com` on the last line to your own email, then press **Run**.
3. **Authentication → Users → Add user → Create new user**: same email, choose a password,
   tick "Auto Confirm User". This is your admin login.
4. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up".
5. **Project Settings → API**: copy the **Project URL** and the **anon public** key.

### 2. Keys
The AK Supabase project URL and publishable key are already in `src/config.js`
(AK project `lhxwhystbhbqzzypyejz`, separate from KhaddarCity). Never put the KhaddarCity keys here.
Newer Supabase projects also need `supabase/permissions.sql` run once in the SQL Editor.

### 3. Run it on your computer
Install Node.js (version 18 or newer) from nodejs.org, then in this folder:
```
npm install
npm run dev
```
Open the link it prints (usually http://localhost:5173). Admin: add `#admin` to the end (browser-only test password: `ak12345`).
The first time you log in, the starting categories and sample products are added to the database.

### 4. Put it online for free (Vercel)
1. Push this folder to GitHub (GitHub Desktop → Commit → Push).
2. vercel.com → **Add New → Project** → pick the AK repository → **Deploy**
   (Vercel detects Vite by itself, no settings needed).
3. Every time you push to GitHub, Vercel updates the website by itself.
4. Later: Vercel → Project → Settings → Domains to connect your AK domain.

## Where things are
- `src/seed.js` – starting categories, sample products, footer links, FAQs, reviews
- `src/store.js` – loading and saving data (Supabase, or this browser if no keys)
- `src/pages/Home.jsx` – all homepage sections
- `src/pages/Admin.jsx` – admin panel
- `src/components/Footer.jsx` – footer
- `src/styles.css` – colours, fonts and layout (colours are at the top)
- `src/brand.js` – the store name (AK) and the line under it
- `supabase/setup.sql` – database tables and security rules

Without the two keys the site still works, but saves everything in that browser only.
