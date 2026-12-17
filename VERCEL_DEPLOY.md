# Deploy Travelu Web to Vercel

## Prerequisites
1. Create a Vercel account at https://vercel.com
2. Install Vercel CLI: `npm install -g vercel`
3. Login: `vercel login`

## Deploy Steps

### 1. Build the web app
```bash
cd apps/web
npx expo export -p web
```

### 2. Deploy to Vercel
```bash
vercel --prod
```

### 3. Or connect GitHub repo
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Set framework preset to "Other"
4. Build command: `cd apps/web && npx expo export -p web`
5. Output directory: `apps/web/dist`
6. Deploy!

## Environment Variables (if needed)

| Variable | Description |
|----------|-------------|
| EXPO_PUBLIC_API_URL | Backend API URL |

## Custom Domain

1. Go to your project settings
2. Add custom domain
3. Update DNS records as instructed
