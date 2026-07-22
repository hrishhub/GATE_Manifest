# Database Setup for Vercel Deployment

The app now uses JSONBin.io for cloud storage since Vercel's file system is read-only.

## Step 1: Get JSONBin.io Credentials

1. Go to [https://jsonbin.io/](https://jsonbin.io/)
2. Sign up for a free account
3. Go to API Keys section
4. Copy your **X-Master-Key** (starts with `$2a$10$...`)

## Step 2: Create a Bin

1. Click "Create New Bin"
2. Name it: `gate-manifest`
3. Set initial content: `[]` (empty array)
4. Save
5. Copy the **Bin ID** from the URL (e.g., `65f1a2b3c4d5e6f7a8b9c0d1`)

## Step 3: Add Environment Variables in Vercel

1. Go to your Vercel project: https://vercel.com/hrishabhs-projects-6537f88b/gate-manifest/settings
2. Click "Environment Variables"
3. Add these variables:
   - **Name**: `JSONBIN_KEY`
   - **Value**: Your X-Master-Key from Step 1
   - **Name**: `JSONBIN_BIN_ID`
   - **Value**: Your Bin ID from Step 2
4. Click "Save"
5. Redeploy your project

## Step 4: Redeploy

After adding environment variables, redeploy:
- Go to Deployments tab
- Click the three dots on latest deployment
- Click "Redeploy"

Or use CLI:
```bash
vercel --prod
```

## Alternative: Use Local JSON Storage (Development Only)

For local development, the app will use a local `manifestations.json` file. This only works locally, not on Vercel.
