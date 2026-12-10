# FreshStock

Expiry tracking and waste prevention for grocery shops. Entrepreneurship project prototype.

**Live app: https://muhammad-waqar022.github.io/freshstock/**

- Product plan: [docs/PLAN.md](docs/PLAN.md)
- Presentation script: [docs/DEMO-SCRIPT.md](docs/DEMO-SCRIPT.md)

## Languages

English is the default. Switch to Urdu (اردو) on the Welcome screen, in Settings, or with the switch above the pitch on a laptop. In Urdu the whole app reads right to left, uses the Noto Nastaliq Urdu typeface, and WhatsApp deal messages are sent in Urdu. Product names stay as printed on the pack.

## Run it on your computer

```bash
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173. On a laptop the app appears inside a phone frame, with the pitch beside it.

## Deploy it free

The app is a static site: `npm run build` produces a `dist` folder that any free host can serve. Pick one option.

### Option A: Netlify Drop (no account setup, 2 minutes)

1. Run `npm run build`
2. Open https://app.netlify.com/drop
3. Drag the `dist` folder onto the page
4. You get a link like `https://something.netlify.app`. Sign up (free) to keep it permanently and rename it, for example `freshstock-demo.netlify.app`

### Option B: Vercel (auto-updates when you push to GitHub)

1. Put this folder in a GitHub repository
2. Go to https://vercel.com, sign in with GitHub, choose **Add New → Project** and import the repo
3. Vercel detects Vite. Click **Deploy**
4. You get `https://your-project.vercel.app`

### Option C: GitHub Pages (workflow already included)

1. Create a GitHub repository and push this folder to it
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**
3. Every push to `main` builds and publishes to `https://<your-username>.github.io/<repo-name>/`

All three give HTTPS, which the phone camera scanner needs.

## Using it on a phone

Open the link in Chrome on Android (or Safari on iPhone), then choose **Add to Home screen**. It opens full-screen like an installed app and works offline. Barcode scanning uses the real camera on Android Chrome; on other browsers it runs a demo scan.

Data is stored on each device. **Settings → Reset sample stock** brings back the original demo data.
