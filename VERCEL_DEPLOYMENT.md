# Vercel Deployment Guide - Kaarwash24 Studio

Your project is now fully optimized for seamless Vercel deployment with serverless functions! 🚀

## Quick Start

### Prerequisites
- Vercel account ([Sign up here](https://vercel.com))
- Your project pushed to GitHub, GitLab, or Bitbucket
- Node.js 20.x or higher

## Deployment Options

### Option 1: Using Vercel Dashboard (Easiest)
1. Go to [https://vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **"Add New..." → "Project"**
3. Import your Git repository
4. Vercel auto-detects configuration from `vercel.json`
5. Click **"Deploy"** ✨

### Option 2: Using Vercel CLI (Recommended for Development)
```bash
npm install -g vercel
vercel
```

For production deployment:
```bash
vercel --prod
```

### Option 3: GitHub Integration (Auto-Deploy)
1. Install [Vercel GitHub App](https://github.com/apps/vercel)
2. Select your repository
3. Vercel auto-deploys on every push to main branch

## Project Configuration

### What's Configured:
✅ **Frontend**: React SPA with Vite + React Router (SPA mode)  
✅ **API Routes**: `/api/*` routed to Vercel serverless functions  
✅ **Build Command**: `pnpm install && npm run build` (Vite builds React SPA)  
✅ **Output Directory**: `dist/spa` (Static React frontend)  
✅ **Serverless Functions**: `/api/*.ts` files auto-converted to functions  
✅ **SPA Fallback**: All routes fallback to `index.html` for React Router  
✅ **Node.js Version**: 20.x LTS (production-ready)  

### Files Involved:
- `vercel.json` - Vercel deployment configuration
- `.vercelignore` - Files to exclude from deployment
- `api/` - Serverless function handlers (TypeScript)
- `client/` - React frontend (SPA mode)
- `dist/spa` - Built frontend (generated during build)

## API Routes

### Creating New API Endpoints

API route files automatically become serverless functions on Vercel.

#### File Structure
```
api/
├── ping.ts          → /api/ping
├── demo.ts          → /api/demo
└── users/
    └── profile.ts   → /api/users/profile
```

#### Example API Handler
Create `api/hello.ts`:
```typescript
import { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  if (req.method === 'POST') {
    const { name } = req.body;
    return res.status(200).json({ message: `Hello, ${name}!` });
  }
  
  res.status(405).json({ error: 'Method not allowed' });
}
```

Access it at: `https://yourdomain.vercel.app/api/hello`

#### Using Environment Variables in API Routes
```typescript
import { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  const apiKey = process.env.SECRET_API_KEY;
  
  // Use apiKey...
  
  res.json({ success: true });
}
```

Then add environment variables in Vercel:
1. Go to **Project Settings → Environment Variables**
2. Add your variables (e.g., `SECRET_API_KEY`)
3. Redeploy

## Environment Variables

### Local Development
Create `.env.local` in your project root:
```env
VITE_API_URL=http://localhost:5173
PING_MESSAGE=Hello from development
```

Access in client code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

### Production on Vercel
1. Go to **Project Settings → Environment Variables**
2. Add variables:
   - `NODE_ENV` = `production` (auto-set)
   - `PING_MESSAGE` = Your message
   - Any custom variables your app needs
3. Click **"Deploy"** to apply changes

## Troubleshooting

### Build Fails
- ✅ Check build logs in Vercel dashboard
- ✅ Verify dependencies in `package.json`
- ✅ Run local build: `npm run build`
- ✅ Run TypeScript check: `npm run typecheck`

### API Routes Not Found (404)
- ✅ Ensure files are in `/api` directory
- ✅ Check file naming (e.g., `api/users.ts` → `/api/users`)
- ✅ Verify Vercel deployment shows function logs
- ✅ API handlers must be `.ts` files with default export

### Frontend Routes Not Working
- ✅ React Router configured for SPA mode
- ✅ `vercel.json` configured for SPA fallback
- ✅ Clear browser cache and redeploy

### Static Assets Not Loading
- ✅ Check `dist/spa` is built correctly
- ✅ Verify relative paths in code
- ✅ Run: `npm run build` to test locally
- ✅ Check `vite.config.ts` build settings

### Environment Variables Not Available
- ✅ Added variable in Vercel dashboard?
- ✅ Redeployed after adding?
- ✅ Variables might take 1-2 minutes to propagate
- ✅ Check function logs for env values

## Development Workflow

### Local Testing
```bash
# Install dependencies
pnpm install

# Start dev server (Vite + Express)
pnpm dev

# Run tests
pnpm test

# Build for production
npm run build

# Type check
npm run typecheck
```

### Before Deploying
```bash
npm run build      # Ensure build succeeds
npm run typecheck  # Catch type errors
npm run test       # Run tests
git push           # Auto-trigger Vercel deployment
```

## Performance Tips

- 🚀 **Vercel Edge Functions** - Use for ultra-fast API responses
- 🖼️ **Image Optimization** - Vercel auto-optimizes images
- 📊 **Web Analytics** - Enable in project settings for insights
- 🔄 **Caching** - Configure cache headers in API responses

## Monitoring & Analytics

1. **Vercel Dashboard** → View deployments, logs, analytics
2. **Deployment URL** → Always available at `https://yourdomain.vercel.app`
3. **Function Logs** → Check `/api/*` function execution
4. **Performance** → Monitor response times and errors

## Support & Resources

- 📖 [Vercel Docs](https://vercel.com/docs)
- 🆘 [Vercel Support](https://vercel.com/help)
- 💬 [Vercel Community](https://github.com/vercel/vercel/discussions)

---

## Deployment Checklist

Before pushing to production:

- [ ] All environment variables added in Vercel dashboard
- [ ] `npm run build` succeeds locally
- [ ] `npm run typecheck` passes
- [ ] API endpoints tested
- [ ] Frontend routes working
- [ ] Assets loading correctly

**Your app is production-ready!** 🎉
