# 🚀 Deployment Guide - EcoLoop Platform

## 📍 Quick Deploy Options

The fastest way to get your app online is using these free platforms:

### Option 1: Vercel (Frontend) + Railway (Backend) - **RECOMMENDED** ✨

### Option 2: Netlify (Frontend) + Render (Backend)

### Option 3: All-in-One with Railway

---

## 🎯 **RECOMMENDED: Vercel + Railway**

This is the fastest and most reliable setup:

### Step 1: Deploy Backend to Railway

**Railway** is perfect for Node.js backends with MongoDB and Socket.IO.

1. **Go to Railway**
   - Visit: https://railway.app/
   - Click "Start a New Project"
   - Sign in with GitHub

2. **Deploy from GitHub**
   - Click "Deploy from GitHub repo"
   - Select: `kiruthikaaruljothiesrap/EwasteManagement`
   - Choose the repository

3. **Configure Backend**
   - Root directory: `/server`
   - Build command: `npm install && npm run build`
   - Start command: `npm start`
   - Port: `5000`

4. **Add Environment Variables**
   Click "Variables" tab and add:
   ```env
   PORT=5000
   MONGODB_URI=<your_mongodb_atlas_uri>
   NODE_ENV=production
   FIREBASE_PROJECT_ID=<your_project_id>
   FIREBASE_CLIENT_EMAIL=<your_service_account_email>
   FIREBASE_PRIVATE_KEY=<your_private_key>
   GEMINI_API_KEY=<your_gemini_key>
   CLIENT_URL=https://your-frontend-url.vercel.app
   ```

5. **Deploy**
   - Railway will automatically deploy
   - Get your backend URL: `https://your-app.railway.app`

---

### Step 2: Deploy Frontend to Vercel

**Vercel** is the best for React/Vite apps.

1. **Go to Vercel**
   - Visit: https://vercel.com/
   - Click "Add New" → "Project"
   - Sign in with GitHub

2. **Import Repository**
   - Click "Import Git Repository"
   - Select: `kiruthikaaruljothiesrap/EwasteManagement`

3. **Configure Frontend**
   - Framework Preset: `Vite`
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Add Environment Variables**
   ```env
   VITE_FIREBASE_API_KEY=<your_firebase_api_key>
   VITE_FIREBASE_AUTH_DOMAIN=<your_project>.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=<your_project_id>
   VITE_FIREBASE_STORAGE_BUCKET=<your_project>.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=<your_sender_id>
   VITE_FIREBASE_APP_ID=<your_app_id>
   VITE_API_BASE_URL=https://your-backend.railway.app/api
   VITE_GOOGLE_MAPS_API_KEY=<optional>
   VITE_GEMINI_API_KEY=<optional>
   ```

5. **Deploy**
   - Click "Deploy"
   - Get your URL: `https://your-app.vercel.app`

6. **Update Backend CORS**
   - Go back to Railway
   - Update `CLIENT_URL` variable with your Vercel URL
   - Redeploy backend

---

## 🎬 **ONE-CLICK DEPLOY BUTTONS**

Add these to your GitHub README.md:

### Deploy Backend to Railway
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/your-template)

### Deploy Frontend to Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kiruthikaaruljothiesrap/EwasteManagement&project-name=ecoloop&repository-name=ecoloop&root-directory=client)

---

## 📋 Prerequisites Checklist

Before deploying, ensure you have:

### ✅ MongoDB Atlas (Free Tier)
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create free cluster (M0)
3. Create database user
4. Whitelist IP: `0.0.0.0/0` (allow from anywhere)
5. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/ecoloop`

### ✅ Firebase Project (Free Tier)
1. Go to: https://console.firebase.google.com/
2. Create new project
3. Enable Authentication (Email/Password, Google)
4. Enable Storage
5. Get web app credentials (API key, etc.)
6. Download service account key for backend

### ✅ Google Gemini API (Optional - Free Tier)
1. Go to: https://ai.google.dev/
2. Get API key
3. Free tier: 60 requests/minute

---

## 🔧 Detailed Deployment Steps

### **Deploy Backend (Railway)**

#### 1. Prepare Backend for Deployment

Create `server/package.json` scripts:
```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "seed": "tsx src/scripts/seed.ts"
  }
}
```

#### 2. Create `railway.json` (optional)
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

#### 3. Environment Variables on Railway
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecoloop
NODE_ENV=production
FIREBASE_PROJECT_ID=ecoloop-app
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@ecoloop-app.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----\n"
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=https://ecoloop.vercel.app
```

#### 4. Deploy
- Push to GitHub
- Railway auto-deploys
- Get URL: `https://ecoloop-production.up.railway.app`

---

### **Deploy Frontend (Vercel)**

#### 1. Create `vercel.json` in client folder
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

#### 2. Environment Variables on Vercel
```env
VITE_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
VITE_FIREBASE_AUTH_DOMAIN=ecoloop-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=ecoloop-app
VITE_FIREBASE_STORAGE_BUCKET=ecoloop-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
VITE_API_BASE_URL=https://ecoloop-production.up.railway.app/api
VITE_GOOGLE_MAPS_API_KEY=optional
VITE_GEMINI_API_KEY=optional
```

#### 3. Deploy
- Connect GitHub repo
- Select `client` as root directory
- Click Deploy
- Get URL: `https://ecoloop.vercel.app`

---

## 🔄 **Alternative: All-in-One Railway**

Deploy both frontend and backend on Railway:

### Deploy Backend
1. Create Railway project from GitHub
2. Select `/server` directory
3. Add environment variables
4. Deploy

### Deploy Frontend
1. Add new service to same project
2. Select `/client` directory
3. Add environment variables
4. Deploy

Both will get Railway domains:
- Backend: `https://server-production.up.railway.app`
- Frontend: `https://client-production.up.railway.app`

---

## 🌐 **Alternative: Netlify + Render**

### Deploy Backend to Render
1. Go to: https://render.com/
2. Create new Web Service
3. Connect GitHub repo
4. Root directory: `server`
5. Build: `npm install && npm run build`
6. Start: `npm start`
7. Add environment variables
8. Deploy

### Deploy Frontend to Netlify
1. Go to: https://www.netlify.com/
2. New site from Git
3. Connect GitHub
4. Base directory: `client`
5. Build: `npm run build`
6. Publish: `dist`
7. Add environment variables
8. Deploy

---

## 🎯 **Post-Deployment Setup**

### 1. Seed Database
```bash
# SSH into Railway or run locally
npm run seed
```

### 2. Test API
```bash
curl https://your-backend.railway.app/api/health
```

### 3. Test Frontend
Visit: `https://your-app.vercel.app`

### 4. Test Socket.IO
Open browser console and check WebSocket connection

### 5. Update CORS
Ensure backend `CLIENT_URL` matches frontend URL

---

## 📊 **Deployment Cost (All Free Tiers)**

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Vercel** | Yes | 100GB bandwidth/month |
| **Railway** | $5 credit/month | 500 hours/month |
| **MongoDB Atlas** | Yes (M0) | 512MB storage |
| **Firebase** | Yes (Spark) | 1GB storage, 10GB transfer |
| **Gemini AI** | Yes | 60 requests/minute |

**Total Cost: FREE** (with limits)

---

## 🔗 **Your Live URLs**

After deployment, you'll have:

### Production URLs
- **Frontend**: `https://ecoloop.vercel.app`
- **Backend API**: `https://ecoloop-production.up.railway.app/api`
- **Health Check**: `https://ecoloop-production.up.railway.app/api/health`

### Demo Accounts
Create demo accounts or use the portal switcher for testing.

---

## 🛠️ **Troubleshooting**

### Backend Issues

**MongoDB Connection Failed:**
- Check connection string
- Whitelist IP `0.0.0.0/0` in MongoDB Atlas
- Verify username/password

**Firebase Auth Failed:**
- Check service account credentials
- Verify private key format (use `\n` for newlines)

**Socket.IO Not Working:**
- Check CORS settings
- Verify CLIENT_URL matches frontend URL

### Frontend Issues

**API Calls Failing:**
- Check `VITE_API_BASE_URL` points to backend
- Verify CORS on backend

**Firebase Auth Not Working:**
- Check all Firebase config variables
- Verify API key is valid

**Build Fails:**
- Check all environment variables are set
- Run `npm run build` locally first

---

## 📱 **Mobile Access**

Your deployed app will be accessible on:
- ✅ Desktop browsers
- ✅ Mobile browsers (iOS, Android)
- ✅ Tablets
- ✅ Any device with internet

Just share the URL: `https://ecoloop.vercel.app`

---

## 🔒 **Security for Production**

### Update CORS (Backend)
```typescript
const corsOptions = {
  origin: ['https://ecoloop.vercel.app'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials: true
};
app.use(cors(corsOptions));
```

### Enable HTTPS
- Vercel: Automatic SSL
- Railway: Automatic SSL
- Firebase: Automatic SSL

### Rate Limiting
Already configured in the backend

### Environment Variables
- Never commit `.env` files
- Use platform environment variable settings
- Rotate keys regularly

---

## 🚀 **CI/CD (Automatic Deployments)**

Both Vercel and Railway support automatic deployments:

### On Git Push
1. Push to `main` branch on GitHub
2. Vercel auto-deploys frontend
3. Railway auto-deploys backend
4. Changes live in ~2 minutes

### Preview Deployments
- Vercel creates preview for each PR
- Railway can create preview environments

---

## 📊 **Monitoring**

### Vercel Analytics
- Automatic performance monitoring
- Real-time visitor analytics
- Core Web Vitals

### Railway Logs
- View real-time logs
- Monitor memory/CPU usage
- Database connection status

### Firebase Console
- Authentication analytics
- Storage usage
- Real-time database stats

---

## 🎉 **You're Done!**

Your EcoLoop platform is now live and accessible worldwide!

Share your links:
- **Live App**: `https://ecoloop.vercel.app`
- **GitHub Repo**: `https://github.com/kiruthikaaruljothiesrap/EwasteManagement`

---

## 📞 **Need Help?**

- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app/
- MongoDB Atlas: https://docs.atlas.mongodb.com/
- Firebase: https://firebase.google.com/docs

---

<div align="center">

### ♻️ **Your E-Waste Platform is Now Online!** 🌍

**Building a zero-waste future, accessible to everyone, everywhere!**

</div>
