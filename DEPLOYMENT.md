# Deploying to Vercel

This guide will help you deploy the Harpy Eagle Shipping website to Vercel with both frontend and backend.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub/GitLab/Bitbucket**: Your code should be in a Git repository
3. **NeonDB Database**: Already configured (connection string in `.env`)

## Deployment Steps

### 1. Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 2. Deploy via Vercel Dashboard (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your Git repository
3. Vercel will auto-detect the Vite framework
4. Configure environment variables (see below)
5. Click "Deploy"

### 3. Configure Environment Variables

In your Vercel project settings, add the following environment variable:

**Variable Name**: `VITE_DATABASE_URL`  
**Value**: Your NeonDB connection string from `.env`

```
postgresql://neondb_owner:npg_s3FMdYWOkh4J@ep-silent-tooth-ah4gjso0-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=verify-full&channel_binding=require
```

> **Important**: Make sure to mark this as a **secret** in Vercel settings.

### 4. Deploy via CLI (Alternative)

```bash
# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Follow the prompts to configure your project
```

## Project Structure

```
transportio/
├── api/                    # Serverless API functions
│   ├── _lib/
│   │   └── db.js          # Database connection
│   ├── categories.js      # Categories API
│   ├── products.js        # Products API
│   ├── messages.js        # Messages API
│   ├── auth.js           # Authentication API
│   ├── stats.js          # Statistics API
│   └── visits.js         # Visitor tracking API
├── src/                   # React frontend
├── vercel.json           # Vercel configuration
└── .vercelignore         # Files to exclude
```

## How It Works

### Serverless Functions

Each file in the `/api` directory becomes a serverless function:

- `/api/categories` → `api/categories.js`
- `/api/products` → `api/products.js`
- `/api/messages` → `api/messages.js`
- `/api/auth` → `api/auth.js`
- `/api/stats` → `api/stats.js`
- `/api/visits` → `api/visits.js`

### API Routes

The `vercel.json` file configures URL rewrites to handle dynamic routes:

- `GET /api/categories/:id` → Categories function with `id` parameter
- `GET /api/products/:id` → Products function with `id` parameter
- `POST /api/messages` → Messages function
- etc.

### Environment Variables

The frontend uses `VITE_API_URL` to determine the API endpoint:

- **Development**: `http://localhost:3001/api`
- **Production**: `/api` (same domain, handled by Vercel)

## Testing Locally with Vercel

Test the serverless functions locally before deploying:

```bash
# Install Vercel CLI
npm install -g vercel

# Run Vercel development server
vercel dev
```

This will start:
- Frontend on `http://localhost:3000`
- API functions on `http://localhost:3000/api/*`

## Post-Deployment

### 1. Verify Deployment

After deployment, Vercel will provide a URL like:
```
https://your-project-name.vercel.app
```

### 2. Test API Endpoints

Test that all API endpoints are working:

```bash
# Test categories
curl https://your-project-name.vercel.app/api/categories

# Test stats
curl https://your-project-name.vercel.app/api/stats
```

### 3. Test Admin Dashboard

1. Navigate to `/admin/login`
2. Login with your admin credentials
3. Verify all CRUD operations work

### 4. Custom Domain (Optional)

Add a custom domain in Vercel project settings:
1. Go to Project Settings → Domains
2. Add your domain (e.g., `harpyeagle.com`)
3. Follow DNS configuration instructions

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_DATABASE_URL` | PostgreSQL connection string | Yes |
| `VITE_API_URL` | API base URL (auto-set in production) | No |

## Troubleshooting

### Database Connection Issues

If you see database connection errors:

1. Verify `VITE_DATABASE_URL` is set correctly in Vercel
2. Check NeonDB is accessible (not paused)
3. Verify SSL settings in connection string

### API Routes Not Working

If API routes return 404:

1. Check `vercel.json` is in the root directory
2. Verify API functions are in `/api` directory
3. Check Vercel deployment logs

### CORS Errors

CORS is configured in each API function. If you see CORS errors:

1. Check the `Access-Control-Allow-Origin` header in API functions
2. Update to specific domain if needed (currently set to `*`)

### Cold Starts

Serverless functions may have a 1-3 second delay on first request (cold start). This is normal. Subsequent requests will be faster.

## Performance Optimization

### 1. Database Connection Pooling

The database connection is optimized for serverless:
- Max 1 connection per function
- 30-second idle timeout
- Connection reuse across invocations

### 2. Caching

Consider adding caching headers for static data:

```javascript
res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
```

### 3. Edge Functions (Pro Plan)

For better global performance, consider upgrading to Vercel Pro and using Edge Functions.

## Monitoring

### Vercel Analytics

Enable Vercel Analytics in project settings to monitor:
- Page views
- Performance metrics
- Error rates

### Database Monitoring

Monitor your NeonDB usage:
- Connection count
- Query performance
- Storage usage

## Support

For issues:
1. Check Vercel deployment logs
2. Review NeonDB logs
3. Check browser console for errors

## Next Steps

1. ✅ Deploy to Vercel
2. ✅ Configure environment variables
3. ✅ Test all functionality
4. 🔄 Add custom domain (optional)
5. 🔄 Enable analytics (optional)
6. 🔄 Set up monitoring (optional)

---

**Congratulations!** Your Harpy Eagle Shipping website is now live on Vercel! 🚀
