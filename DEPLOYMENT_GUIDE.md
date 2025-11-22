# 📦 Deployment Guide - Shopping Complex

## Quick Start for Deployment

This guide covers deploying the Shopping Complex e-commerce application to Vercel and other platforms.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Vercel Deployment (Recommended)](#vercel-deployment-recommended)
3. [Custom Server Deployment](#custom-server-deployment)
4. [Environment Setup](#environment-setup)
5. [Post-Deployment Checks](#post-deployment-checks)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

- ✅ Node.js 18.0.0 or higher
- ✅ npm or yarn package manager
- ✅ Git repository initialized
- ✅ GitHub account (for Vercel)
- ✅ All environment variables configured

## Vercel Deployment (Recommended)

Vercel is the creator of Next.js and provides the best integration.

### Step 1: Prepare Your Repository

```bash
# Ensure all changes are committed
git add .
git commit -m "Prepare for deployment"

# Push to your GitHub repository
git push origin main
```

### Step 2: Deploy on Vercel

**Option A: Using Vercel CLI**

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from your project directory
cd d:\Aadi\freelancing\all_poc\MultiShop
vercel

# Follow the prompts and choose:
# - Project name: shopping-complex
# - Framework preset: Next.js
# - Root directory: ./ (current directory)
```

**Option B: Using Vercel Dashboard**

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New Project"
4. Select your GitHub repository
5. Configure project settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
6. Add Environment Variables (see [Environment Setup](#environment-setup))
7. Click "Deploy"

### Step 3: Configure Environment Variables on Vercel

1. Go to Project Settings → Environment Variables
2. Add the following variables:

```
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=generate-a-strong-secret-here
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_public_key
RAZORPAY_SECRET=your_razorpay_secret_key
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### Step 4: Monitor Deployment

- Check deployment progress in Vercel Dashboard
- Review build logs for any errors
- Once deployed, your app will be available at `https://[project-name].vercel.app`

## Custom Server Deployment

For deploying to your own server (AWS, DigitalOcean, Heroku, etc.)

### Step 1: Build the Application

```bash
npm install
npm run build
```

This creates:
- `.next/` - Production build
- `package.json` - Dependencies
- `public/` - Static assets

### Step 2: Prepare for Production

```bash
# Copy only necessary files to production server
.next/
public/
package.json
package-lock.json
.env.local (do NOT commit this)
```

### Step 3: Deploy to Server

**Example: Ubuntu/Debian Server**

```bash
# SSH into your server
ssh user@your-server.com

# Navigate to app directory
cd /var/www/shopping-complex

# Install production dependencies only
npm ci --production

# Set environment variables
nano .env.local
# Add your environment variables here

# Start the application
npm start

# Or use a process manager (PM2)
npm install -g pm2
pm2 start npm --name "shopping-complex" -- start
pm2 save
```

**With Nginx Reverse Proxy:**

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Environment Setup

### Local Development (.env.local)

```env
# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Razorpay Payment Gateway
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_1234567890abcd
RAZORPAY_SECRET=your_razorpay_secret

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### Production Environment

Never commit `.env.local` to version control. Set these on your deployment platform:

**Vercel Environment Variables:**
1. Project Settings → Environment Variables
2. Add variables for Production, Preview, and Development environments
3. Redeploy after adding variables

**Self-Hosted Environment Variables:**
1. Create `.env.production.local` on your server
2. Set all required variables
3. Ensure file permissions are secure: `chmod 600 .env.production.local`

## Post-Deployment Checks

### Verify Deployment

```bash
# Check application is running
curl https://your-app.vercel.app/

# Check API endpoints
curl https://your-app.vercel.app/api/auth/session

# Check build stats (optional)
npm run build && du -sh .next/
```

### Performance Monitoring

1. **Vercel Analytics**
   - Dashboard → Analytics
   - Monitor Core Web Vitals
   - Check error rates

2. **NextAuth Session**
   - Verify authentication works
   - Test login/logout

3. **Image Optimization**
   - Load pages and verify images
   - Check Network tab for WebP/AVIF formats

### Security Checks

- ✅ Verify security headers are present
- ✅ Test authentication flows
- ✅ Check environment variables are not exposed
- ✅ Verify HTTPS is enforced
- ✅ Test password-protected pages

## Troubleshooting

### Build Failures

**Error: "Cannot find module"**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Error: "NEXTAUTH_SECRET not set"**
- Generate a secret: `openssl rand -base64 32`
- Add to environment variables on deployment platform
- Redeploy

### Runtime Issues

**Authentication not working**
- Verify `NEXTAUTH_URL` matches your deployment domain
- Check `NEXTAUTH_SECRET` is set
- Clear browser cookies and try again

**Images not loading**
- Verify remote patterns in `next.config.js`
- Check image URLs are accessible
- Verify no CORS issues

**Performance Issues**
- Check Vercel Analytics for slow pages
- Review build size: `npm run build`
- Enable/disable experimental features in `next.config.js`

## Useful Commands

```bash
# Development
npm run dev              # Start dev server with hot reload

# Production
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run ESLint

# Debugging
npm run build -- --debug # Build with debug info
```

## Database Setup (When Backend is Added)

When connecting to MongoDB:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

For local MongoDB:
```bash
# Start MongoDB
mongod

# Connect in .env.local
MONGODB_URI=mongodb://localhost:27017/shopping-complex
```

## Monitoring & Maintenance

### Vercel-Specific

- Monitor build times
- Check deployment history
- Set up auto-redeployment on Git push (default)
- Review analytics dashboard weekly

### Best Practices

- Keep dependencies updated: `npm audit fix`
- Monitor error rates
- Test major features after deployment
- Keep `.env` files secure
- Use branch previews for testing

## FAQ

**Q: How do I roll back a deployment?**
A: In Vercel Dashboard → Deployments → Select previous deployment → Click "Redeploy"

**Q: Can I use a custom domain?**
A: Yes, in Project Settings → Domains → Add your domain

**Q: How do I enable SSL/HTTPS?**
A: Vercel provides automatic HTTPS with free SSL certificates

**Q: What's the maximum file size?**
A: Vercel functions have 512MB limit, files are split appropriately

**Q: How to handle secrets securely?**
A: Use environment variables only, never commit secrets to Git

## Support & Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/app/building-your-application/deploying)
- [Vercel Documentation](https://vercel.com/docs)
- [NextAuth.js Docs](https://next-auth.js.org/)
- [Project README](./README.md)

---

**Last Updated**: November 22, 2025
**Next.js Version**: 16.0.0
