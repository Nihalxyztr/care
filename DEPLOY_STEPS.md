# Quick Deploy Steps

## ✅ What's Already Done:
- ✅ Git repository initialized
- ✅ All files committed
- ✅ render.yaml created
- ✅ package.json updated with start script
- ✅ app.js updated to use PORT environment variable
- ✅ .gitignore created

## 🚀 Next Steps (You Need to Do):

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `careconnect` (or any name)
3. **Don't** initialize with README
4. Click "Create repository"
5. Copy the repository URL (e.g., `https://github.com/yourusername/careconnect.git`)

### Step 2: Push to GitHub
Run these commands (replace with your GitHub repo URL):
```bash
git remote add origin https://github.com/yourusername/careconnect.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Render
1. Go to https://dashboard.render.com
2. Sign up/Login
3. Click "New +" → "Blueprint"
4. Connect GitHub (if not already connected)
5. Select your `careconnect` repository
6. Render will auto-detect `render.yaml`
7. Click "Apply"

### Step 4: Set Environment Variables
In Render dashboard → Your service → Environment tab:
- Click "Add Environment Variable"
- Add these one by one:

```
MONGODB_URI = mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/careconnect?retryWrites=true&w=majority
JWT_SECRET = careconnect-secret
DOCTOR_JWT_SECRET = doctor-secret-key
NODE_ENV = production
```

### Step 5: Deploy
1. Click "Manual Deploy" → "Deploy latest commit"
2. Wait 2-5 minutes for build
3. Your app will be live at: `https://careconnect.onrender.com`

## ⚠️ Important Notes:
- Make sure MongoDB Atlas Network Access allows all IPs (0.0.0.0/0) for Render
- File uploads won't persist on free tier (consider cloud storage)
- Free tier spins down after 15 min inactivity

