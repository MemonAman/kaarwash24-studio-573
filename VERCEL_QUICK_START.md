# Quick Vercel Deployment Guide

## 3-Step Deployment

### Step 1: Push to Git
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push
```

### Step 2: Import on Vercel
1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Select your Git repository
4. Click "Import"

### Step 3: Deploy
Vercel will auto-detect everything from `vercel.json` and deploy!

---

## Adding Environment Variables (Optional)

If your app uses environment variables:

1. Go to **Project Settings** → **Environment Variables**
2. Add each variable:
   - Variable name (e.g., `PING_MESSAGE`)
   - Variable value
3. Click "Deploy" button again to apply changes

---

## Your API Routes

Files in `/api` folder automatically become serverless functions:

- `api/ping.ts` → https://yourapp.vercel.app/api/ping
- `api/demo.ts` → https://yourapp.vercel.app/api/demo
- `api/hello.ts` → https://yourapp.vercel.app/api/hello

---

## Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Build fails | Check build logs in Vercel dashboard |
| API returns 404 | Verify file is in `/api` folder with `.ts` extension |
| Frontend routes broken | Clear browser cache, hard reload (Ctrl+Shift+R) |
| ENV variables not working | Add to Vercel dashboard, then redeploy |

---

## Monitor Your Deployment

1. **Dashboard**: https://vercel.com/dashboard
2. **Live Site**: Click the deployment URL
3. **Logs**: Click on deployment to view build/function logs
4. **Analytics**: Enable in project settings

---

For detailed guide, see [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)
