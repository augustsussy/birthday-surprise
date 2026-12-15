# A Little Place Called Us
Run: `npm install` then `npm run dev`. Build: `npm run build`.
Edit content in `src/data/*.js`. Put photos in `public/images/memories` and `public/images/photobooth`, music at `public/music/song.mp3`.
## Deploy to Vercel
Push to GitHub, import the repo in Vercel (Framework: Vite, build `npm run build`, output `dist`). Or run `npx vercel`.
## Password note
The password in `config.js` runs in the browser. It is a casual barrier only. Anyone can read it from the site code, and photos in `public/` stay reachable by direct URL. Do not treat it as security.

## Uploads and letters (shared between you two)
1. Create a free project at supabase.com. In the SQL Editor, run `supabase.sql`.
2. Settings > API: copy the Project URL and the anon public key.
3. Locally: copy `.env.example` to `.env` and fill both values. On Vercel: add the same two as Environment Variables, then redeploy.
Without these, the site still works but saves only in the browser you use.

Letters can be written by anyone but not edited or deleted (the database blocks it). Photos and strips can be added, edited and deleted from the site.
Anyone with the site link (and the password, if you enable it) can add content, so share the link only with your boyfriend. Don't treat it as locked down.
