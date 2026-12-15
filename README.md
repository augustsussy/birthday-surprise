# A Little Place Called Us
Run: `npm install` then `npm run dev`. Build: `npm run build`.
Edit content in `src/data/*.js`. Put photos in `public/images/memories` and `public/images/photobooth`, music at `public/music/song.mp3`.
## Deploy to Vercel
Push to GitHub, import the repo in Vercel (Framework: Vite, build `npm run build`, output `dist`). Or run `npx vercel`.
## Password note
The password in `config.js` runs in the browser. It is a casual barrier only. Anyone can read it from the site code, and photos in `public/` stay reachable by direct URL. Do not treat it as security.
