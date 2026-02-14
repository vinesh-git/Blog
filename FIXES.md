# Common Issues & Fixes

## Issue: MDX Compilation Error

If you see this error:
```
Error: [next-mdx-remote] error compiling MDX:
Cannot read properties of undefined (reading 'inTable')
```

**Fix:** The blog now uses a simplified markdown renderer instead of full MDX. This is already fixed in the latest version.

**If you still see issues:**

1. Delete `node_modules` and `package-lock.json`:
```bash
rm -rf node_modules package-lock.json
```

2. Reinstall dependencies:
```bash
npm install
```

3. Restart dev server:
```bash
npm run dev
```

## Issue: 404 on /about or /contact pages

**Fix:** These pages are now included. If you cloned an older version:

1. Create `app/about/page.js` (see the file in the repo)
2. Create `app/contact/page.js` (see the file in the repo)

## Issue: Blog posts not showing

**Checklist:**
- [ ] Files are in `content/posts/` directory
- [ ] Files have `.mdx` or `.md` extension
- [ ] Files have proper frontmatter (see examples)
- [ ] Dev server was restarted after adding files

**Frontmatter format:**
```markdown
---
title: "Your Post Title"
excerpt: "Brief description"
date: "2025-02-10"
author: "Your Name"
tags: ["Tag1", "Tag2"]
image: "https://example.com/image.jpg"
---

Your content here...
```

## Issue: Images not loading

**For external images (Unsplash, etc.):**

Add domains to `next.config.js`:

```javascript
images: {
  domains: [
    'images.unsplash.com',
    'res.cloudinary.com',
    'yourdomain.com'
  ],
}
```

**For local images:**

1. Place in `public/images/`
2. Reference as `/images/filename.jpg`
3. No domain configuration needed

## Issue: Environment variables not working

**Development:**
1. Create `.env.local` file in root directory
2. Add variables (see `.env.local.example`)
3. Restart dev server

**Production (Vercel):**
1. Go to project settings
2. Environment Variables section
3. Add each variable
4. Redeploy

**Important:** Client-side variables must start with `NEXT_PUBLIC_`

## Issue: Newsletter signup not working

The newsletter API endpoint requires either ConvertKit or Mailchimp credentials.

**ConvertKit setup:**
1. Sign up at https://convertkit.com
2. Get API key from Settings
3. Create a form, get Form ID
4. Add to `.env.local`:
```
CONVERTKIT_API_KEY=your_key
CONVERTKIT_FORM_ID=your_id
```

**Mailchimp setup:**
1. Sign up at https://mailchimp.com
2. Get API key from Account → Extras → API keys
3. Find List ID in Audience → Settings
4. Add to `.env.local`:
```
MAILCHIMP_API_KEY=your_key
MAILCHIMP_LIST_ID=your_id
MAILCHIMP_SERVER=us1
```

## Issue: AdSense ads not showing

**Before approval:**
- Ads show as placeholders (gray boxes)
- This is normal during development

**After AdSense approval:**
1. Add Publisher ID to `.env.local`:
```
NEXT_PUBLIC_ADSENSE_ID=pub-XXXXXXXXXX
```

2. Update `public/ads.txt` with your Publisher ID

3. Redeploy

4. Ads may take 24-48 hours to start showing

## Issue: Slow build times

**Optimize:**

1. Reduce number of posts during development
2. Use `npm run dev` (not `npm run build`)
3. Only build for production before deployment

**For large blogs (100+ posts):**

Consider enabling incremental static regeneration:

```javascript
// app/blog/[slug]/page.js
export const revalidate = 3600; // Revalidate every hour
```

## Issue: Lighthouse score below 90

**Common fixes:**

1. **Images:** Ensure all use Next.js `Image` component
2. **Fonts:** Preload in `app/layout.js` (already done)
3. **JavaScript:** Minimize client components
4. **Caching:** Verify headers in `next.config.js`

**Check specifically:**
- Run in production mode: `npm run build && npm start`
- Test on real domain (not localhost)
- Clear browser cache before testing

## Issue: Deployment fails on Vercel

**Common causes:**

1. **Build errors:** Check build logs in Vercel dashboard
2. **Missing env variables:** Add in Vercel settings
3. **Large images:** Optimize before committing
4. **Dependencies:** Run `npm install` locally first

**Debug steps:**

1. Build locally:
```bash
npm run build
```

2. Fix any errors shown

3. Commit and push again

4. Check Vercel deployment logs

## Issue: Search Console not indexing

**Wait first:** Google can take 1-7 days for first index

**Then check:**

1. Sitemap submitted: https://yourdomain.com/sitemap.xml
2. No robots.txt blocking
3. No noindex tags in meta
4. Request indexing in Search Console

**Force indexing:**
1. Go to URL Inspection in Search Console
2. Enter your homepage URL
3. Click "Request Indexing"

## Issue: Analytics not tracking

**Debug checklist:**

1. Measurement ID correct in `.env.local`?
2. Starts with `G-` (not `UA-`)?
3. Script loading? (Check View Source)
4. Browser console errors?
5. Ad blocker disabled for testing?

**Verify:**
1. Visit site in incognito mode
2. Check Real-Time reports in GA4
3. Should show 1 active user (you)

## Issue: Mobile site looks broken

**Quick fixes:**

1. Test on actual device (not just browser resize)
2. Check viewport meta tag exists (already in layout)
3. Verify responsive styles in `globals.css`
4. Test on multiple devices/browsers

**Common mobile issues:**
- Images too large → Use `next/image`
- Text too small → Check font-size in CSS
- Buttons too small → Minimum 44x44px
- Horizontal scroll → Check for fixed widths

## Getting More Help

**Documentation:**
- Next.js: https://nextjs.org/docs
- Vercel: https://vercel.com/docs
- MDN Web Docs: https://developer.mozilla.org

**Communities:**
- r/nextjs on Reddit
- Next.js Discord
- Stack Overflow

**Still stuck?**

1. Check browser console for errors
2. Check Vercel deployment logs
3. Try the "nuclear option": delete everything, re-clone, fresh start

**Nuclear option (last resort):**
```bash
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

---

Most issues are solved by:
1. Restarting dev server
2. Clearing cache
3. Checking environment variables
4. Reading error messages carefully

**Remember:** Error messages usually tell you exactly what's wrong!
