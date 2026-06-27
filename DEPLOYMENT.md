# V0.DEV ULTIMATE - Deployment Guide

## Quick Deployment to Vercel (1 minute)

### Method 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Method 2: GitHub + Vercel
1. Push to GitHub
2. Go to https://vercel.com/import
3. Select your repo
4. Click "Deploy"

## Production Checklist

- [ ] Gemini API Key configured
- [ ] Vercel Token configured (for deployment feature)
- [ ] Environment variables set in `.env.local`
- [ ] Tested all features locally
- [ ] API keys rotated if exposed
- [ ] All dependencies updated

## Environment Variables

### Required
```env
NEXT_PUBLIC_GEMINI_API_KEY=your_key_here
```

### Optional
```env
VERCEL_ACCESS_TOKEN=your_token_here
```

## Performance Optimization

The app is already optimized for:
- ✅ Code splitting
- ✅ Image optimization
- ✅ CSS minification
- ✅ JavaScript compression
- ✅ API response caching

## Security Best Practices

1. **Never commit keys to git**
   - Use `.env.local` for local development
   - Set secrets in Vercel dashboard for production

2. **Rotate keys regularly**
   - Create new Gemini keys quarterly
   - Create new Vercel tokens annually

3. **Monitor API usage**
   - Check Google Cloud Console for Gemini
   - Check Vercel dashboard for deployments

4. **Use strong passwords**
   - Enable 2FA on API accounts
   - Use secure token storage

## Troubleshooting Deployment

### Build fails
```bash
npm run build
```
Check for TypeScript errors

### API keys not working
- Verify keys in Vercel Environment Variables
- Restart deployment after adding keys
- Check API quotas in respective dashboards

### Out of memory
Increase Node.js memory:
```bash
NODE_OPTIONS=--max-old-space-size=4096 npm run build
```

## Monitoring

- Check Vercel Analytics: https://vercel.com
- Monitor API usage: https://cloud.google.com
- Check logs: `vercel logs`

## Rollback

To rollback to previous version:
```bash
vercel rollback
```

---

**Deployed and secure!** 🔒
