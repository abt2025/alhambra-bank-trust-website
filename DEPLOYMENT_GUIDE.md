# Deployment Guide - Alhambra Bank & Trust Website

## Overview

This guide provides step-by-step instructions for deploying the Alhambra Bank & Trust website to various hosting platforms. The website is built as a static React application that can be deployed to any static hosting service.

## Prerequisites

- Node.js 18+ installed
- Git repository access
- Hosting platform account (Netlify, Vercel, etc.)
- Domain name (optional)

## Build Process

### 1. Prepare Production Build

```bash
# Navigate to project directory
cd alhambra-bank-exact-copy

# Install dependencies
npm install

# Create production build
npm run build
```

This creates an optimized `dist/` folder containing:
- `index.html` - Main HTML file
- `assets/` - Optimized CSS, JS, and image files
- `favicon.ico` - Bank favicon

### 2. Verify Build

```bash
# Preview production build locally
npm run preview

# Open http://localhost:4173 to test
```

## Deployment Options

### Option 1: Netlify (Recommended)

#### Method A: Drag and Drop
1. Go to [netlify.com](https://netlify.com)
2. Sign up/login to your account
3. Drag the `dist/` folder to the deployment area
4. Your site will be live at a random URL (e.g., `amazing-site-123.netlify.app`)

#### Method B: Git Integration
1. Push code to GitHub repository
2. Connect Netlify to your GitHub account
3. Select the repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18
5. Deploy automatically on every push

#### Custom Domain Setup
1. Go to Site Settings → Domain Management
2. Add custom domain: `alhambrabank.ky`
3. Configure DNS records as instructed
4. SSL certificate will be automatically provisioned

### Option 2: Vercel

#### Deployment Steps
1. Install Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Deploy: `vercel --prod`
4. Follow prompts to configure deployment

#### Configuration File
Create `vercel.json` in project root:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Option 3: GitHub Pages

#### Setup Steps
1. Push code to GitHub repository
2. Go to repository Settings → Pages
3. Select source: GitHub Actions
4. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Build
      run: npm run build
    
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./dist
```

### Option 4: AWS S3 + CloudFront

#### S3 Setup
1. Create S3 bucket with website hosting enabled
2. Upload `dist/` contents to bucket
3. Configure bucket policy for public read access
4. Enable static website hosting

#### CloudFront Setup
1. Create CloudFront distribution
2. Set S3 bucket as origin
3. Configure custom domain and SSL certificate
4. Set up proper caching rules

#### Deployment Script
```bash
#!/bin/bash
# Build the project
npm run build

# Sync to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## Domain Configuration

### DNS Records
For custom domain `alhambrabank.ky`:

```
Type    Name    Value                           TTL
A       @       [hosting-provider-ip]           300
CNAME   www     alhambrabank.ky                300
```

### SSL Certificate
- Most hosting providers offer free SSL certificates
- Ensure HTTPS redirect is enabled
- Verify certificate covers both `alhambrabank.ky` and `www.alhambrabank.ky`

## Performance Optimization

### Build Optimization
The production build automatically includes:
- **Code minification**: JavaScript and CSS are minified
- **Tree shaking**: Unused code is removed
- **Asset optimization**: Images are compressed
- **Gzip compression**: Text files are compressed

### Additional Optimizations
1. **Enable Gzip/Brotli compression** on hosting platform
2. **Set proper cache headers**:
   ```
   Cache-Control: public, max-age=31536000 (for assets)
   Cache-Control: public, max-age=0, must-revalidate (for HTML)
   ```
3. **Configure CDN** for global content delivery
4. **Enable HTTP/2** for improved performance

## Security Configuration

### Security Headers
Configure these headers on your hosting platform:

```
Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

### HTTPS Configuration
- Force HTTPS redirects
- Use HSTS headers
- Ensure all external resources use HTTPS

## Monitoring and Analytics

### Google Analytics Setup
1. Create Google Analytics account
2. Add tracking code to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Performance Monitoring
- Set up Core Web Vitals monitoring
- Configure uptime monitoring
- Monitor page load speeds

## Backup and Recovery

### Automated Backups
1. **Source Code**: Stored in Git repository
2. **Build Artifacts**: Can be regenerated from source
3. **Configuration**: Document all hosting configurations

### Recovery Process
1. Clone repository: `git clone [repo-url]`
2. Install dependencies: `npm install`
3. Build project: `npm run build`
4. Deploy to hosting platform

## Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### Routing Issues (404 on refresh)
Configure hosting platform for SPA routing:

**Netlify**: Create `_redirects` file in `public/`:
```
/*    /index.html   200
```

**Vercel**: Add to `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

#### Image Loading Issues
- Verify images are in `src/assets/` directory
- Check import paths in components
- Ensure images are included in build output

### Performance Issues
1. **Check bundle size**: `npm run build` shows asset sizes
2. **Analyze bundle**: Use tools like `webpack-bundle-analyzer`
3. **Optimize images**: Convert to WebP format
4. **Enable compression**: Configure hosting platform

## Maintenance

### Regular Updates
1. **Dependencies**: Update monthly with `npm update`
2. **Security patches**: Monitor for security advisories
3. **Performance**: Regular performance audits
4. **Content**: Update contact information and services as needed

### Monitoring Checklist
- [ ] Website uptime and availability
- [ ] Page load performance
- [ ] SSL certificate expiration
- [ ] Domain renewal dates
- [ ] Hosting platform status
- [ ] Analytics and user behavior

## Support Contacts

### Technical Issues
- **Hosting Platform**: Contact platform-specific support
- **Domain Issues**: Contact domain registrar
- **Code Issues**: Refer to development team

### Emergency Procedures
1. **Site Down**: Check hosting platform status
2. **Security Issue**: Immediately contact security team
3. **Performance Degradation**: Review recent changes and rollback if necessary

---

**Last Updated**: September 18, 2025  
**Version**: 1.0  
**Prepared for**: Alhambra Bank & Trust Development Team
