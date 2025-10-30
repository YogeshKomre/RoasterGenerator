# GitHub & Deployment Quick Reference

## 🚀 Push to GitHub (Copy & Paste)

```bash
cd wfm-roster-app

# Configure Git
git config --global user.name "YogeshKomre"
git config --global user.email "your-email@github.com"

# Initialize and commit
git init
git add .
git commit -m "Initial commit: WFM Roster Generator AI - Complete full-stack application"

# Push to GitHub
git branch -M main
git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git
git push -u origin main
```

---

## 🌐 Deploy Backend to Heroku (Copy & Paste)

```bash
# Install Heroku CLI first from: https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create Heroku app
heroku create wfm-roster-api

# Deploy backend
cd backend
git push heroku main

# View logs
heroku logs --tail

# Get app info
heroku apps:info wfm-roster-api
```

**Your Backend URL**: `https://wfm-roster-api.herokuapp.com`

---

## 🎨 Deploy Frontend to Netlify (Manual Steps)

1. Go to https://netlify.com
2. Sign up or log in
3. Click "New site from Git"
4. Select GitHub and authorize
5. Choose: `YogeshKomre/RoasterGenerator`
6. Configure build settings:
   - **Build command**: `cd frontend && npm run build`
   - **Publish directory**: `frontend/build`
7. Click "Deploy site"
8. Wait for deployment (2-3 minutes)
9. Add environment variable:
   - Go to Site settings → Build & deploy → Environment
   - Add: `REACT_APP_API_URL` = `https://wfm-roster-api.herokuapp.com/api`
   - Trigger redeploy

**Your Frontend URL**: `https://your-site.netlify.app`

---

## 📱 Deploy Full Stack to Railway (Copy & Paste)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Deploy backend
cd backend
railway up

# Deploy frontend
cd ../frontend
railway up
```

---

## 🔄 Update After Deployment

### When you make changes:

```bash
# Commit changes
git add .
git commit -m "Your commit message"

# Push to GitHub (auto-deploys to Netlify)
git push origin main

# Push to Heroku (auto-deploys backend)
git push heroku main
```

---

## 🔗 Your Live URLs

After deployment, save these URLs:

```
GitHub Repository:
https://github.com/YogeshKomre/RoasterGenerator

Frontend (Netlify):
https://your-site.netlify.app

Backend API (Heroku):
https://wfm-roster-api.herokuapp.com

API Documentation:
https://wfm-roster-api.herokuapp.com/docs
```

---

## 🐛 Common Issues & Fixes

### Git Push Fails: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git
git push -u origin main
```

### Heroku Deploy Fails: "Slug size too large"
```bash
# Add to .gitignore
echo "node_modules/" >> .gitignore
echo "venv/" >> .gitignore
git add .gitignore
git commit -m "Update gitignore"
git push heroku main
```

### Frontend Won't Connect to Backend
1. Check `REACT_APP_API_URL` in Netlify environment variables
2. Verify backend is running: `heroku logs --tail`
3. Check browser console for CORS errors

### Netlify Build Fails
1. Check build logs in Netlify dashboard
2. Verify `npm run build` works locally
3. Check all dependencies in `package.json`

---

## 📊 Deployment Status Check

### Check Heroku Backend
```bash
# View logs
heroku logs --tail -a wfm-roster-api

# Check app status
heroku apps:info wfm-roster-api

# Open app
heroku open -a wfm-roster-api
```

### Check Netlify Frontend
1. Go to https://netlify.com
2. Select your site
3. Check "Deploys" tab for status
4. View build logs if needed

---

## 🔐 Environment Variables

### Heroku Backend
```bash
heroku config:set API_HOST=0.0.0.0 -a wfm-roster-api
heroku config:set API_PORT=8000 -a wfm-roster-api
```

### Netlify Frontend
1. Site settings → Build & deploy → Environment
2. Add: `REACT_APP_API_URL=https://wfm-roster-api.herokuapp.com/api`
3. Redeploy

---

## 📈 Monitor Your App

### Heroku Monitoring
```bash
# View real-time logs
heroku logs --tail -a wfm-roster-api

# View app metrics
heroku metrics -a wfm-roster-api

# Check dyno status
heroku ps -a wfm-roster-api
```

### Netlify Monitoring
1. Dashboard → Analytics
2. Check deployment history
3. Monitor build times

---

## 🔄 Continuous Deployment

Every push to GitHub automatically deploys:

```bash
# Make changes
git add .
git commit -m "Your changes"

# Push to GitHub
git push origin main

# Netlify auto-deploys frontend (2-3 min)
# Heroku auto-deploys backend (1-2 min)
```

---

## 🎯 Quick Checklist

### Before First Deployment
- [ ] GitHub account created
- [ ] Repository created at https://github.com/YogeshKomre/RoasterGenerator
- [ ] Heroku account created
- [ ] Netlify account created
- [ ] All code committed locally

### During Deployment
- [ ] Code pushed to GitHub
- [ ] Backend deployed to Heroku
- [ ] Frontend deployed to Netlify
- [ ] Environment variables configured
- [ ] Tests passed

### After Deployment
- [ ] Frontend loads at live URL
- [ ] Backend API responds
- [ ] Can upload files
- [ ] Can generate rosters
- [ ] Can download Excel

---

## 📞 Support Links

- **GitHub Help**: https://docs.github.com
- **Heroku Docs**: https://devcenter.heroku.com
- **Netlify Docs**: https://docs.netlify.com
- **Git Tutorial**: https://git-scm.com/doc

---

## 🎉 Success Indicators

✅ GitHub shows all files  
✅ Heroku shows "Deployed"  
✅ Netlify shows "Published"  
✅ Frontend loads in browser  
✅ API responds at `/docs`  
✅ Can upload and generate rosters  

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: ✅ Ready to Deploy
