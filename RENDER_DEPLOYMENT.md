# Deploying CareConnect to Render

## Prerequisites
1. GitHub account (or GitLab/Bitbucket)
2. Render account (sign up at https://render.com)
3. MongoDB Atlas connection string (already set up)

## Step 1: Push Your Code to GitHub

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create a GitHub repository**:
   - Go to https://github.com/new
   - Create a new repository (don't initialize with README)
   - Copy the repository URL

3. **Push your code**:
   ```bash
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy on Render

### Option A: Using render.yaml (Recommended)

1. **Go to Render Dashboard**: https://dashboard.render.com
2. **Click "New +"** → **"Blueprint"**
3. **Connect your GitHub repository**
4. **Select your repository** and branch
5. **Render will automatically detect `render.yaml`**
6. **Click "Apply"**

### Option B: Manual Setup

1. **Go to Render Dashboard**: https://dashboard.render.com
2. **Click "New +"** → **"Web Service"**
3. **Connect your GitHub account** (if not already connected)
4. **Select your repository**
5. **Configure the service**:
   - **Name**: `careconnect` (or any name you prefer)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (or choose a paid plan)

## Step 3: Set Environment Variables

In your Render service dashboard:

1. Go to **"Environment"** tab
2. Add these environment variables:

   ```
   MONGODB_URI = mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/careconnect?retryWrites=true&w=majority
   JWT_SECRET = careconnect-secret
   DOCTOR_JWT_SECRET = doctor-secret-key
   NODE_ENV = production
   ```

   **Important**: 
   - Use your actual MongoDB Atlas connection string
   - Use strong, random values for JWT secrets in production
   - Click "Save Changes" after adding each variable

## Step 4: Deploy

1. Click **"Manual Deploy"** → **"Deploy latest commit"**
2. Wait for the build to complete (usually 2-5 minutes)
3. Once deployed, you'll get a URL like: `https://careconnect.onrender.com`

## Step 5: File Uploads Issue

**Important**: Render's free tier has an ephemeral filesystem. Uploaded files will be lost on restart.

**Solutions**:
1. **Use MongoDB GridFS** (store files in database)
2. **Use cloud storage** (AWS S3, Cloudinary, etc.)
3. **Upgrade to paid plan** with persistent disk

For now, the app will work but file uploads won't persist.

## Troubleshooting

### Build Fails
- Check build logs in Render dashboard
- Ensure all dependencies are in `package.json`
- Verify Node.js version compatibility

### App Crashes
- Check runtime logs in Render dashboard
- Verify environment variables are set correctly
- Ensure MongoDB Atlas IP whitelist includes Render's IPs (or use 0.0.0.0/0)

### Database Connection Issues
- Verify `MONGODB_URI` is correct in environment variables
- Check MongoDB Atlas Network Access (whitelist IPs)
- Ensure database user has correct permissions

## Post-Deployment

1. **Test your deployed app**: Visit your Render URL
2. **Monitor logs**: Check Render dashboard for any errors
3. **Set up custom domain** (optional): In Render dashboard → Settings → Custom Domain

## Notes

- Free tier services spin down after 15 minutes of inactivity (takes ~30s to wake up)
- Free tier has 512MB RAM limit
- Consider upgrading for production use

