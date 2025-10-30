# Live Web Deployment Guide - WFM Roster Generator AI

## 🌐 Complete Guide to Going Live

This guide will help you deploy your WFM Roster Generator to production with live URLs.

---

## 📋 Quick Summary

| Platform | Frontend | Backend | Cost | Setup Time |
|----------|----------|---------|------|-----------|
| **Netlify** | ✅ | ❌ | Free | 5 min |
| **Vercel** | ✅ | ❌ | Free | 5 min |
| **Heroku** | ✅ | ✅ | Free/Paid | 10 min |
| **Railway** | ✅ | ✅ | Free/Paid | 10 min |
| **Render** | ✅ | ✅ | Free/Paid | 10 min |

---

## 🚀 Option 1: Netlify (Frontend) + Heroku (Backend)

### Recommended for: Best free option with good performance

### Frontend on Netlify

**Step 1: Connect GitHub**
1. Go to https://netlify.com
2. Click "New site from Git"
3. Select GitHub and authorize
4. Choose your RoasterGenerator repository

**Step 2: Configure Build**
- Build command: `cd frontend && npm run build`
- Publish directory: `frontend/build`
- Click "Deploy site"

**Step 3: Get Frontend URL**
- Your site will be at: `https://your-site.netlify.app`

**Step 4: Set Environment Variables**
1. Go to Site settings → Build & deploy → Environment
2. Add: `REACT_APP_API_URL=https://your-backend-url.herokuapp.com/api`
3. Trigger redeploy

### Backend on Heroku

**Step 1: Create Heroku Account**
1. Go to https://www.heroku.com
2. Sign up (free tier available)
3. Install Heroku CLI

**Step 2: Create Procfile**

Create `backend/Procfile`:
```
web: gunicorn -w 4 -b 0.0.0.0:$PORT main:app
```

**Step 3: Update Requirements**

Add to `backend/requirements.txt`:
```
gunicorn==21.2.0
```

**Step 4: Deploy**

```bash
cd backend
heroku login
heroku create wfm-roster-api
git push heroku main
```

**Step 5: Get Backend URL**
```bash
heroku open
```

Your API is at: `https://wfm-roster-api.herokuapp.com`

**Step 6: Update Frontend**

Update `frontend/.env`:
```
REACT_APP_API_URL=https://wfm-roster-api.herokuapp.com/api
```

Redeploy frontend on Netlify.

---

## 🎯 Option 2: Vercel (Full Stack)

### Recommended for: Easiest setup with Vercel

### Step 1: Deploy Frontend

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - Framework: React
   - Root Directory: `frontend`
   - Build: `npm run build`
   - Output: `build`
5. Click "Deploy"

Your frontend is live at: `https://your-project.vercel.app`

### Step 2: Deploy Backend (Separate)

For backend, use Heroku or Railway (see below).

---

## 🚂 Option 3: Railway (Full Stack - Recommended)

### Recommended for: Easiest full-stack deployment

### Step 1: Create Railway Account

1. Go to https://railway.app
2. Sign up with GitHub
3. Authorize Railway

### Step 2: Deploy Backend

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your RoasterGenerator repository
4. Configure:
   - Root directory: `backend`
   - Start command: `gunicorn -w 4 -b 0.0.0.0:$PORT main:app`
5. Click "Deploy"

**Add Environment Variables:**
- Go to Variables
- Add: `PORT=8000`

Get your backend URL from the Railway dashboard.

### Step 3: Deploy Frontend

1. Create new project
2. Select your repository
3. Configure:
   - Root directory: `frontend`
   - Build: `npm run build`
   - Start: `npm start`
4. Add environment variable:
   - `REACT_APP_API_URL=your-backend-url/api`
5. Deploy

Your frontend is live!

---

## 🎪 Option 4: Render (Full Stack)

### Recommended for: Good free tier with auto-deploy

### Backend on Render

**Step 1: Create Account**
1. Go to https://render.com
2. Sign up with GitHub

**Step 2: Create Web Service**
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure:
   - Name: `wfm-roster-api`
   - Environment: `Python 3`
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn -w 4 -b 0.0.0.0:$PORT main:app`
   - Root directory: `backend`
4. Click "Create Web Service"

**Step 3: Get Backend URL**
- Your API is at: `https://wfm-roster-api.onrender.com`

### Frontend on Render

**Step 1: Create Static Site**
1. Click "New +" → "Static Site"
2. Connect your GitHub repository
3. Configure:
   - Name: `wfm-roster-app`
   - Build command: `cd frontend && npm install && npm run build`
   - Publish directory: `frontend/build`
4. Click "Create Static Site"

**Step 2: Add Environment Variable**
1. Go to Environment
2. Add: `REACT_APP_API_URL=https://wfm-roster-api.onrender.com/api`
3. Redeploy

Your frontend is live!

---

## 📱 Option 5: Docker + Cloud Run (Google Cloud)

### Recommended for: Scalable solution

### Step 1: Create Google Cloud Account

1. Go to https://cloud.google.com
2. Create new project
3. Enable Cloud Run API

### Step 2: Create Dockerfile

**Backend Dockerfile** (`backend/Dockerfile`):
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8080", "main:app"]
```

**Frontend Dockerfile** (`frontend/Dockerfile`):
```dockerfile
FROM node:16-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:16-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=build /app/build ./build
CMD ["serve", "-s", "build", "-l", "3000"]
```

### Step 3: Deploy Backend

```bash
cd backend
gcloud run deploy wfm-roster-api \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Step 4: Deploy Frontend

```bash
cd frontend
gcloud run deploy wfm-roster-app \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

## 🔄 Automatic Deployment with GitHub Actions

### Create Workflow File

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to Netlify (Frontend)
      uses: nwtgck/actions-netlify@v2
      with:
        publish-dir: './frontend/build'
        production-branch: main
        github-token: ${{ secrets.GITHUB_TOKEN }}
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
    
    - name: Deploy to Heroku (Backend)
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
        heroku_app_name: "wfm-roster-api"
        heroku_email: ${{ secrets.HEROKU_EMAIL }}
        appdir: "backend"
```

### Add GitHub Secrets

1. Go to Settings → Secrets and variables → Actions
2. Add:
   - `NETLIFY_AUTH_TOKEN`: From Netlify
   - `NETLIFY_SITE_ID`: From Netlify
   - `HEROKU_API_KEY`: From Heroku
   - `HEROKU_EMAIL`: Your Heroku email

---

## 🎯 Step-by-Step: Fastest Deployment (15 minutes)

### Step 1: Push to GitHub (2 min)

```bash
cd wfm-roster-app
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git
git push -u origin main
```

### Step 2: Deploy Backend to Heroku (5 min)

```bash
# Add Procfile
echo "web: gunicorn -w 4 -b 0.0.0.0:\$PORT main:app" > backend/Procfile

# Add gunicorn to requirements
echo "gunicorn==21.2.0" >> backend/requirements.txt

# Deploy
heroku login
heroku create wfm-roster-api
cd backend
git push heroku main
```

Get your backend URL: `https://wfm-roster-api.herokuapp.com`

### Step 3: Deploy Frontend to Netlify (5 min)

1. Go to https://netlify.com
2. Click "New site from Git"
3. Connect GitHub
4. Select RoasterGenerator
5. Configure:
   - Build: `cd frontend && npm run build`
   - Publish: `frontend/build`
6. Add environment variable:
   - `REACT_APP_API_URL=https://wfm-roster-api.herokuapp.com/api`
7. Deploy

Get your frontend URL: `https://your-site.netlify.app`

### Step 4: Test (3 min)

1. Open frontend URL
2. Upload sample data
3. Generate roster
4. Download Excel

✅ Done! Your app is live!

---

## 📊 Live URLs Format

After deployment, you'll have:

```
Frontend: https://your-site.netlify.app
Backend:  https://wfm-roster-api.herokuapp.com
GitHub:   https://github.com/YogeshKomre/RoasterGenerator
```

---

## 🔐 Production Checklist

### Before Going Live

- [ ] All code pushed to GitHub
- [ ] Environment variables configured
- [ ] API CORS configured for live URL
- [ ] Database backups set up (if applicable)
- [ ] Error logging configured
- [ ] SSL/HTTPS enabled (automatic on most platforms)

### After Going Live

- [ ] Test all features
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Set up alerts
- [ ] Document live URLs
- [ ] Share with stakeholders

---

## 🐛 Troubleshooting

### Frontend Won't Load

**Check:**
1. Build logs in deployment platform
2. Environment variables set
3. API URL correct
4. Browser console for errors

### API Connection Fails

**Check:**
1. Backend is running
2. API URL in frontend .env
3. CORS configuration
4. Network connectivity

### Deployment Fails

**Check:**
1. All dependencies in requirements.txt
2. Procfile exists and correct
3. Build command works locally
4. No secrets in code

---

## 📈 Monitoring & Maintenance

### Daily
- Check error logs
- Monitor uptime

### Weekly
- Review performance metrics
- Check for failed deployments

### Monthly
- Update dependencies
- Review security
- Backup data

---

## 🎉 Success!

Your WFM Roster Generator is now live!

**Share your live URLs:**
- Frontend: `https://your-site.netlify.app`
- GitHub: `https://github.com/YogeshKomre/RoasterGenerator`

---

## 📞 Support Resources

- **Netlify Docs**: https://docs.netlify.com
- **Heroku Docs**: https://devcenter.heroku.com
- **Railway Docs**: https://docs.railway.app
- **Render Docs**: https://render.com/docs
- **GitHub Docs**: https://docs.github.com

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: ✅ Ready for Production
