# StealerGuards — Cyber Threat Intelligence & Infostealer Post-Compromise Containment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Next-generation Cyber Threat Intelligence (CTI) platform built to intercept infostealer drops (LummaC2, Vidar, RedLine, Stealc, Meduza) across 1,420+ dark web & Telegram channels, automating instantaneous session cookie invalidation via enterprise Identity Providers (Okta, Microsoft Entra ID, Google Workspace).

---

## 🚀 Automatic Deployment on Vercel

This repository is pre-configured with zero-configuration automatic deployment for **Vercel** via `vercel.json`.

### Option 1: One-Click Instant Deployment
1. Click the **[Deploy with Vercel](https://vercel.com/new)** button above.
2. Select your GitHub repository.
3. Vercel will automatically detect the **Vite** framework and `vercel.json` configuration.
4. Click **Deploy**. Your site will be live on an SSL-enabled `.vercel.app` domain within seconds.

### Option 2: Automatic Git Push Deployment
1. Connect your GitHub repository in your [Vercel Dashboard](https://vercel.com/dashboard).
2. Every push to your `main` branch will automatically build and deploy the production bundle.
3. Preview deployments are automatically created for Pull Requests and branches.

### Option 3: Deploy via Vercel CLI
```bash
# 1. Install Vercel CLI globally
npm i -g vercel

# 2. Login to your Vercel account
vercel login

# 3. Deploy to production
vercel --prod
```

---

## ⚙️ Vercel Preset Settings
The project includes `/vercel.json` with the following optimized defaults:
- **Framework**: `Vite`
- **Build Command**: `npm run build` (`tsc && vite build`)
- **Output Directory**: `dist`
- **Single Page Application (SPA) Rewrites**: All sub-routes seamlessly fall back to `/index.html`.
- **Static Asset Caching**: 1-year immutable caching for `/assets/*`.
- **Crawler & AI Directives**: CORS and MIME headers enabled for `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and `/llms-full.txt`.
- **Security Headers**: Standard enterprise headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start local development server (Port 3000)
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview
```
