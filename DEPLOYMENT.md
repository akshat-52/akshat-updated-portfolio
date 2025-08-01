# Deployment Guide

This guide covers how to deploy the Akshat Kumar Portfolio website to various platforms.

## 🚀 Vercel Deployment (Recommended)

Vercel is the recommended platform for deploying this React/Vite application.

### Prerequisites
- GitHub account
- Vercel account (free tier available)
- Code pushed to a GitHub repository

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/akshat-portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Configure project settings:
     - Framework Preset: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

3. **Environment Variables** (if needed)
   - No environment variables required for this static site

4. **Custom Domain** (optional)
   - Go to Project Settings → Domains
   - Add your custom domain
   - Configure DNS records as instructed

### Automatic Deployments
- Every push to the main branch will trigger a new deployment
- Pull requests will create preview deployments

## 🌐 Alternative Deployment Options

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository

3. **Configuration**
   - Build command: `npm run build`
   - Publish directory: `dist`

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Build and deploy**
   ```bash
   npm run build
   npm run deploy
   ```

4. **Configure GitHub Pages**
   - Go to repository Settings → Pages
   - Select source: Deploy from a branch
   - Select branch: gh-pages

### Firebase Hosting

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Configure firebase.json**
   ```json
   {
     "hosting": {
       "public": "dist",
       "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
       "rewrites": [
         {
           "source": "**",
           "destination": "/index.html"
         }
       ]
     }
   }
   ```

4. **Build and deploy**
   ```bash
   npm run build
   firebase deploy
   ```

## 🔧 Pre-deployment Checklist

### Performance
- [ ] Run `npm run build` successfully
- [ ] Check bundle sizes are reasonable
- [ ] Test production build locally with `npm run preview`
- [ ] Verify all images are optimized
- [ ] Check Core Web Vitals

### SEO
- [ ] Update meta tags in `index.html`
- [ ] Update sitemap.xml with correct URLs
- [ ] Verify robots.txt is correct
- [ ] Test structured data with Google's Rich Results Test

### Content
- [ ] Update personal information in `src/data/profileData.ts`
- [ ] Add real project images and links
- [ ] Update LinkedIn profile URL
- [ ] Add GitHub profile URL if available
- [ ] Update contact email

### Security
- [ ] Remove any sensitive information
- [ ] Verify no API keys are exposed
- [ ] Check security headers in vercel.json

### Accessibility
- [ ] Test with screen reader
- [ ] Verify keyboard navigation works
- [ ] Check color contrast ratios
- [ ] Test with browser zoom at 200%

### Browser Testing
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test in Edge
- [ ] Test on mobile devices

## 📊 Monitoring and Analytics

### Google Analytics (Optional)
1. Create Google Analytics account
2. Add tracking code to `index.html`
3. Configure goals and events

### Performance Monitoring
- Use Vercel Analytics (built-in)
- Monitor Core Web Vitals
- Set up alerts for performance regressions

### Error Tracking (Optional)
- Consider adding Sentry for error tracking
- Monitor console errors in production

## 🔄 Continuous Deployment

The project is configured for automatic deployment:
- Push to main branch → Production deployment
- Pull requests → Preview deployments
- All deployments include build optimization and security headers

## 🆘 Troubleshooting

### Build Failures
- Check Node.js version compatibility
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check for TypeScript errors: `npm run build`

### Deployment Issues
- Verify build command and output directory
- Check for case-sensitive file paths
- Ensure all dependencies are in package.json

### Performance Issues
- Analyze bundle with `npm run build -- --analyze`
- Optimize images and assets
- Consider code splitting for large components

## 📞 Support

For deployment issues:
1. Check the platform's documentation
2. Review build logs for errors
3. Test locally with production build
4. Contact platform support if needed
