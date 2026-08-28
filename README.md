# AI Applications & Solutions

Static marketing site showcasing two apps: **Lie Detector App** and **Barn Game**.
Plain HTML/CSS/JS — no build step, no framework, no dependencies.

## Run locally

```bash
python -m http.server 5500
```

Then open http://localhost:5500.

## Deploy to Vercel

This repo needs no build command — it's served as-is.

1. Go to [vercel.com/new](https://vercel.com/new) and import this repo.
2. Framework Preset: **Other**. Leave Build Command and Output Directory blank.
3. Deploy.

Every push to `main` redeploys automatically.
