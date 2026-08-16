# Sanskriti's Birthday Website 🎂

Single-file site — `index.html` does everything. No build step.

## Edit it
Open **`config.js`** in any text editor (VS Code, TextEdit, Notepad). That's the only file you touch. Change:
- `friendshipStart` — the real date you became friends
- `unlockAt` — the site stays locked (with a countdown) until this moment. Default: midnight 2 Sept IST.
  Testing shortcuts: add `?preview=1` to the URL to skip the lock AND the password (straight in);
  add `?testgate=1` to skip only the lock so you can try the password question.
- `gate` — the password question, hint and accepted answers (default answer: "food")
- `openWhen` — the "Open when…" envelope texts
- `typewriter` — words on the first screen
- `whatsapp` — your number with country code (e.g. `919876543210`) to show a "Reply to Tilak" button
- `notes`, `letter`, `wishes` — your own words
- The blooming-tree message at the end is in `index.html`: search `tree-msg`

Keep `index.html`, `config.js` and `photos/` together in the same folder when you deploy.
- `photos` — put images in the `photos/` folder and set `src: "photos/1.jpg"` etc.

## Deploy (free) — pick one

**Vercel (easiest, ~2 min)**
1. Go to https://vercel.com and sign in with GitHub/Google.
2. Click "Add New… → Project" → drag this whole folder onto the page (or import a GitHub repo).
3. Framework preset: *Other*. Click Deploy. You get a link like `sanskriti-bday.vercel.app`.
   (Rename the project in Settings for a nicer link.)

**GitHub Pages**
1. Create a public repo, e.g. `for-sanskriti`, upload `index.html` (+ `photos/`).
2. Repo → Settings → Pages → Source: "Deploy from a branch" → main / root → Save.
3. Live in ~1 minute at `https://<your-username>.github.io/for-sanskriti/`.

**Netlify Drop** — https://app.netlify.com/drop, drag the folder, done.

Tip: test on your phone before sending — the mic-blow works on mobile Chrome/Safari over https.
