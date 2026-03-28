# Deployment Guide - Pear Media AI

This guide covers deploying the Pear Media AI application to various hosting platforms.

## Quick Deployment Summary

| Platform | Effort | Cost | Speed | Auto-Deploy |
|----------|--------|------|-------|-------------|
| Vercel | ⭐ | Free | Fastest | ✅ |
| Netlify | ⭐⭐ | Free | Very Fast | ✅ |
| GitHub Pages | ⭐⭐⭐ | Free | Medium | ❌ |
| AWS S3 | ⭐⭐⭐⭐ | Free Tier | Medium | ❌ |

## 🚀 Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy React apps with automatic CI/CD.

### Step 1: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (recommended) or email
3. Authorize Vercel to access your GitHub account

### Step 2: Import Your GitHub Repository
1. Click **"New Project"** on Vercel dashboard
2. Select **"Import Git Repository"**
3. Search for `pearmedia-ai-prototype`
4. Click **Import**

### Step 3: Configure Project
1. Under **Project Name**, keep as `pearmedia-ai-prototype`
2. Framework Preset: Select **Create React App**
3. Build Command: `npm run build` (default)
4. Output Directory: `build` (default)
5. Production Branch: `main` (or your branch)

### Step 4: Add Environment Variables
1. Click **"Environment Variables"**
2. Add the following variables:
   ```
   REACT_APP_OPENAI_KEY = your_openai_key
   REACT_APP_GEMINI_KEY = your_gemini_key
   REACT_APP_STABILITY_KEY = your_stability_ai_key
   ```
3. Click **"Save"**

### Step 5: Deploy
1. Click **"Deploy"**
2. Wait 2-3 minutes for deployment
3. Get your live URL (e.g., `https://pearmedia-ai.vercel.app`)

### Setting Up Custom Domain (Optional)
1. Go to **Project Settings** → **Domains**
2. Click **"Add"**
3. Enter your custom domain
4. Update DNS records at your domain registrar
5. Vercel will verify and enable HTTPS

## 📦 Deploy to Netlify

### Step 1: Build Locally
```bash
npm run build
```

### Step 2: Connect to Netlify
Option A - Using Netlify CLI:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=build
```

Option B - Using Dashboard:
1. Go to [netlify.com](https://netlify.com)
2. Click **"New site from Git"**
3. Connect your GitHub account
4. Select repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click **Deploy site**

### Step 3: Set Environment Variables
1. Go to **Site Settings** → **Build & Deploy** → **Environment**
2. Click **"Edit variables"**
3. Add your API keys
4. Redeploy

## 📄 Deploy to GitHub Pages

### Step 1: Update package.json
```json
{
  "homepage": "https://yourusername.github.io/pearmedia-ai-prototype",
  ...
}
```

### Step 2: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 3: Add Deploy Scripts
Add to package.json scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

### Step 4: Deploy
```bash
npm run deploy
```

### Step 5: Enable GitHub Pages
1. Go to repository **Settings**
2. Scroll to **Pages**
3. Select **gh-pages** branch
4. Save
5. Your site will be available at the homepage URL

## ☁️ Deploy to AWS S3 + CloudFront

### Prerequisites
- AWS account
- AWS CLI installed and configured
- S3 bucket created

### Step 1: Create S3 Bucket
```bash
aws s3 mb s3://pearmedia-ai-prod
```

### Step 2: Build Project
```bash
npm run build
```

### Step 3: Upload to S3
```bash
aws s3 sync build/ s3://pearmedia-ai-prod --delete
```

### Step 4: Setup CloudFront (Optional)
1. Go to CloudFront
2. Create distribution
3. Set origin domain to your S3 bucket
4. Set default root object to `index.html`
5. Configure cache settings

### Step 5: Enable Static Website Hosting
```bash
aws s3 website s3://pearmedia-ai-prod \
  --index-document index.html \
  --error-document index.html
```

## 🔐 Environment Variables Security

### Best Practices
1. ✅ Always use environment variables for API keys
2. ✅ Never commit .env to version control
3. ✅ Use different keys for dev/staging/production
4. ✅ Rotate keys periodically
5. ✅ Use least-privilege API scopes

### Masking Keys in Logs
Add to vercel.json:
```json
{
  "env": {
    "REACT_APP_OPENAI_KEY": "@openai_key",
    "REACT_APP_GEMINI_KEY": "@gemini_key",
    "REACT_APP_STABILITY_KEY": "@stability_key"
  }
}
```

## 🧪 Pre-Deployment Checklist

- [ ] `npm run build` completes without errors
- [ ] All environment variables are set
- [ ] API keys are valid and have sufficient quota
- [ ] .env is in .gitignore
- [ ] README has setup instructions
- [ ] Security headers are configured
- [ ] CORS is properly configured
- [ ] Rate limiting is implemented
- [ ] Error handling is comprehensive
- [ ] Performance is optimized

## 📊 Monitoring & Analytics

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to App.tsx:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <>
      <YourApp />
      <Analytics />
    </>
  );
}
```

### Error Tracking with Sentry
```bash
npm install @sentry/react
```

## 🚨 Troubleshooting

### Issue: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: API keys not working
1. Verify keys are correct in platform dashboard
2. Check environment variables are set in deployment platform
3. Ensure variables have `REACT_APP_` prefix

### Issue: Build fails
1. Check browser console for errors
2. Verify TypeScript types are correct
3. Run `npm run build` locally to reproduce

### Issue: Slow deployment
- Check network connection
- Verify API latency
- Check deployment platform status

## 📞 Support

For deployment issues:
- Check platform-specific documentation
- Review deployment logs
- Verify environment variables
- Test API keys independently

## Next Steps

1. ✅ Deploy to your chosen platform
2. ✅ Test both workflows
3. ✅ Share with friends
4. ✅ Get feedback
5. ✅ Iterate and improve
