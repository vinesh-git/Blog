# Deployment Guide - Launch in 30 Minutes

This guide will get your blog live on the internet with a custom domain and HTTPS.

## Prerequisites

- [ ] GitHub account
- [ ] Domain name (optional but recommended)
- [ ] Vercel account (free)

## Step 1: Push to GitHub

```bash
# Navigate to your project
cd profitable-blog

# Initialize git repository
git init

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit - production-ready blog"

# Create GitHub repository (via GitHub website)
# Then connect your local repo:
git remote add origin https://github.com/yourusername/your-blog.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset:** Next.js
   - **Root Directory:** ./
   - **Build Command:** `next build` (auto-detected)
   - **Output Directory:** `.next` (auto-detected)
5. Add environment variables:
   - Click "Environment Variables"
   - Add all variables from `.env.local.example`
   - Click "Deploy"

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod
```

**Deployment time:** 2-3 minutes

## Step 3: Add Custom Domain

### Buy a Domain (if needed)

**Recommended registrars:**
- Namecheap: $8-12/year
- Google Domains: $12/year
- Cloudflare: At-cost pricing

### Connect Domain to Vercel

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Enter your domain (e.g., `yourdomain.com`)
4. Click "Add"

### Update DNS Records

Vercel will show you the required DNS records. Add these to your domain registrar:

**For root domain (yourdomain.com):**
- Type: A
- Host: @
- Value: 76.76.19.61
- TTL: 3600 (or Auto)

**For www subdomain:**
- Type: CNAME
- Host: www
- Value: cname.vercel-dns.com
- TTL: 3600 (or Auto)

**DNS propagation time:** 5 minutes to 48 hours (usually 10-30 minutes)

**Verify:** Check at https://www.whatsmydns.net

### HTTPS Auto-Configuration

Vercel automatically provisions SSL certificates via Let's Encrypt.
- No action required
- Certificate renews automatically
- HTTPS enabled in ~5 minutes after DNS propagation

## Step 4: Update Site URLs

After domain is connected, update these files:

1. **app/layout.js:**
   ```javascript
   metadataBase: new URL('https://yourdomain.com'),
   ```

2. **app/sitemap.xml/route.js:**
   ```javascript
   const baseUrl = 'https://yourdomain.com';
   ```

3. **app/robots.txt/route.js:**
   ```javascript
   sitemap: 'https://yourdomain.com/sitemap.xml',
   ```

4. **public/ads.txt:**
   ```
   # Already at correct location
   ```

Commit and push changes:
```bash
git add .
git commit -m "Update production URLs"
git push
```

Vercel will auto-deploy (30-60 seconds).

## Step 5: Verify Deployment

Check these URLs:
- [ ] Homepage: `https://yourdomain.com`
- [ ] Blog post: `https://yourdomain.com/blog/[post-slug]`
- [ ] Sitemap: `https://yourdomain.com/sitemap.xml`
- [ ] Robots: `https://yourdomain.com/robots.txt`
- [ ] Ads.txt: `https://yourdomain.com/ads.txt`

## Step 6: Performance Check

Run Lighthouse audit:

1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Select "Desktop" and "Mobile"
4. Click "Analyze page load"

**Target scores:**
- Performance: 90+
- Accessibility: 90+
- Best Practices: 100
- SEO: 100

**Common issues:**
- Images not optimized → Use Next.js Image component
- Fonts not preloaded → Add to layout.js
- No meta tags → Check metadata in page files

## Step 7: Set Up Google Search Console

1. Go to https://search.google.com/search-console
2. Click "Add property" → "Domain"
3. Enter: `yourdomain.com`
4. Verify via DNS TXT record:
   - Google provides a TXT record
   - Add to your DNS settings
   - Wait 5-10 minutes
   - Click "Verify" in Search Console

5. Submit sitemap:
   - Go to "Sitemaps" (left sidebar)
   - Enter: `sitemap.xml`
   - Click "Submit"

**Indexing time:** 1-7 days for first pages

## Step 8: Set Up Google Analytics

1. Go to https://analytics.google.com
2. Create account + property
3. Copy Measurement ID (G-XXXXXXXXXX)
4. Add to Vercel environment variables:
   - Go to project settings
   - Environment Variables
   - Add: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
   - Redeploy (or wait for next deployment)

**Verify:** Check Real-Time reports in GA4 (visit your site in incognito)

## CI/CD Configuration (Auto-Deploy)

Vercel automatically sets up CI/CD:

**How it works:**
1. Push to `main` branch → Auto-deploys to production
2. Push to other branches → Creates preview deployment
3. Pull requests → Generates preview URL

**Preview deployments:**
- Every PR gets a unique URL
- Test before merging
- Automatically cleaned up after merge

**Custom deployment settings:**

```json
// vercel.json (optional)
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1"],
  "functions": {
    "app/api/**/*.js": {
      "maxDuration": 10
    }
  }
}
```

## Environment Variables Management

**Development (.env.local):**
```bash
NEXT_PUBLIC_ADSENSE_ID=pub-XXXXXXXXXX
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
CONVERTKIT_API_KEY=your_key
```

**Production (Vercel):**
1. Project Settings → Environment Variables
2. Add each variable
3. Select: Production, Preview, Development
4. Save

**Update variables:**
1. Change in Vercel dashboard
2. Trigger redeploy (or wait for next push)

## Rollback Procedure

If deployment breaks:

1. Go to Vercel dashboard
2. Click "Deployments"
3. Find last working deployment
4. Click "..." → "Promote to Production"

**Instant rollback:** Previous version goes live in seconds

## Monitoring Setup

### 1. Uptime Monitoring

**UptimeRobot (Free):**
1. Sign up at https://uptimerobot.com
2. Add new monitor
3. URL: `https://yourdomain.com`
4. Check interval: 5 minutes
5. Alert contacts: Your email

### 2. Error Tracking (Optional)

**Sentry (Free tier):**
```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

Add to environment variables:
```
NEXT_PUBLIC_SENTRY_DSN=your_dsn_here
```

## Performance Monitoring

**Vercel Analytics (Free):**
1. Go to project → Analytics
2. Click "Enable Analytics"
3. View Core Web Vitals
4. Monitor performance scores

**Custom monitoring:**
```javascript
// app/layout.js
import { SpeedInsights } from "@vercel/speed-insights/next"

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
```

## Post-Deployment Checklist

- [ ] Site loads at custom domain
- [ ] HTTPS enabled (green lock)
- [ ] All pages accessible
- [ ] Images loading correctly
- [ ] Forms working (newsletter signup)
- [ ] Google Analytics tracking
- [ ] Search Console verified
- [ ] Sitemap submitted
- [ ] ads.txt accessible
- [ ] Lighthouse score 90+
- [ ] Mobile responsive
- [ ] Uptime monitoring active

## Troubleshooting

### Site not loading
- Check DNS propagation: https://www.whatsmydns.net
- Verify DNS records in domain registrar
- Wait 24-48 hours for full propagation

### 404 errors
- Check file paths and routes
- Verify `app/` directory structure
- Check deployment logs in Vercel

### Slow load times
- Run Lighthouse audit
- Optimize images (use Next.js Image)
- Enable Vercel caching headers
- Check bundle size: `npm run build`

### Environment variables not working
- Verify variable names (exact match)
- Redeploy after adding variables
- Check variable is set for "Production"
- Use `NEXT_PUBLIC_` prefix for client-side variables

## Maintenance Schedule

**Daily:**
- Check uptime status
- Monitor GA4 real-time data

**Weekly:**
- Review Search Console errors
- Check performance metrics
- Publish new content

**Monthly:**
- Review Lighthouse scores
- Update dependencies: `npm update`
- Audit broken links
- Check backup status

## Backup Strategy

**Automated (via Git):**
- Every push backs up code to GitHub
- Deployment history in Vercel (rollback anytime)

**Content backup:**
```bash
# Backup content locally
git clone https://github.com/yourusername/your-blog.git backup

# Or download from GitHub
# Repository → Code → Download ZIP
```

**Database backup (if you add one later):**
- Set up automated daily backups
- Store in different location (S3, Google Drive)

## Scaling Considerations

**Current free tier limits (Vercel):**
- 100 GB bandwidth/month
- 100 GB-hours serverless execution
- 6,000 build minutes/month

**When to upgrade:**
- Traffic > 50k visitors/month
- Need custom redirects (>1024)
- Want password protection
- Need advanced analytics

**Cost at scale:**
- Vercel Pro: $20/month (unlimited bandwidth)
- Hosting for 100k visitors: $0-20/month
- Much cheaper than WordPress hosting

## Success Metrics

Track these in first 30 days:

- [ ] First visitor (Day 1)
- [ ] First Google index (Day 3-7)
- [ ] 100 visitors (Week 2-3)
- [ ] First Google ranking (Week 3-4)
- [ ] 1,000 visitors (Month 2-3)

**Celebrate milestones!** Each one proves your system works.

---

**You're live!** 🚀

Next step: Start publishing content consistently.
