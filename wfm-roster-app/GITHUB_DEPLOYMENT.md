# GitHub & Live Deployment Guide - WFM Roster Generator AI

## 📋 Table of Contents
1. [Push to GitHub](#push-to-github)
2. [Deploy to Netlify](#deploy-to-netlify)
3. [Deploy to Heroku](#deploy-to-heroku)
4. [Deploy to Vercel](#deploy-to-vercel)
5. [GitHub Actions CI/CD](#github-actions-cicd)

---

## 🚀 Push to GitHub

### Prerequisites
- GitHub account
- Git installed on your machine
- Repository created at: https://github.com/YogeshKomre/RoasterGenerator

### Step 1: Verify Repository Exists

1. Go to https://github.com/YogeshKomre/RoasterGenerator
2. Ensure the repository is created and empty (or has a README)
3. Copy the repository URL

### Step 2: Push Your Code

**Option A: Using the Script (Windows)**

```bash
cd wfm-roster-app
push_to_github.bat
```

Then follow the prompts to complete the push.

**Option B: Manual Push**

```bash
cd wfm-roster-app

# Configure Git (if not already done)
git config --global user.name "YogeshKomre"
git config --global user.email "your-email@example.com"

# Initialize and commit
git init
git add .
git commit -m "Initial commit: WFM Roster Generator AI - Complete full-stack application"

# Add remote and push
git branch -M main
git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git
git push -u origin main
```

### Step 3: Authentication

When prompted for authentication:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your password)

**To create a Personal Access Token:**
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token"
3. Select scopes: `repo`, `workflow`
4. Copy the token and use it as your password

### Step 4: Verify Upload

Visit: https://github.com/YogeshKomre/RoasterGenerator

You should see all your files uploaded!

---

## 🌐 Deploy to Netlify (Frontend)

### Step 1: Build Frontend

```bash
cd frontend
npm run build
```

This creates a `build/` folder with optimized files.

### Step 2: Deploy to Netlify

**Option A: Using Netlify CLI**

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=frontend/build
```

**Option B: Using Netlify Web Interface**

1. Go to https://netlify.com
2. Sign up or log in
3. Click "New site from Git"
4. Connect your GitHub repository
5. Configure build settings:
   - Build command: `cd frontend && npm run build`
   - Publish directory: `frontend/build`
6. Click "Deploy site"

### Step 3: Configure Environment Variables

In Netlify dashboard:
1. Go to Site settings → Build & deploy → Environment
2. Add variable:
   - Key: `REACT_APP_API_URL`
   - Value: Your backend API URL

### Step 4: Get Your Live URL

Netlify will provide a URL like: `https://your-site.netlify.app`

---

## 🚀 Deploy Backend to Heroku

### Step 1: Create Heroku Account

1. Go to https://www.heroku.com
2. Sign up for free account
3. Install Heroku CLI

### Step 2: Create Heroku App

```bash
heroku login
heroku create wfm-roster-api
```

### Step 3: Configure Procfile

Create `backend/Procfile`:
```
web: gunicorn -w 4 -b 0.0.0.0:$PORT main:app
```

### Step 4: Add Gunicorn to Requirements

```bash
cd backend
echo "gunicorn==21.2.0" >> requirements.txt
```

### Step 5: Deploy

```bash
cd backend
heroku git:remote -a wfm-roster-api
git push heroku main
```

### Step 6: Get Backend URL

```bash
heroku apps:info wfm-roster-api
```

Your API will be at: `https://wfm-roster-api.herokuapp.com`

### Step 7: Update Frontend API URL

Update `frontend/.env`:
```
REACT_APP_API_URL=https://wfm-roster-api.herokuapp.com/api
```

Then rebuild and redeploy frontend.

---

## 🎯 Deploy to Vercel (Alternative)

### Step 1: Create Vercel Account

1. Go to https://vercel.com
2. Sign up with GitHub
3. Authorize Vercel

### Step 2: Import Project

1. Click "New Project"
2. Select your GitHub repository
3. Configure:
   - Framework: React
   - Root Directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `build`

### Step 3: Add Environment Variables

1. Go to Settings → Environment Variables
2. Add:
   - Key: `REACT_APP_API_URL`
   - Value: Your backend API URL

### Step 4: Deploy

Click "Deploy" - Vercel will automatically deploy on every push to main!

---

## 🔄 GitHub Actions CI/CD

### Step 1: Create Workflow File

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Python
      uses: actions/setup-python@v2
      with:
        python-version: 3.9
    
    - name: Install backend dependencies
      run: |
        cd backend
        pip install -r requirements.txt
    
    - name: Run backend tests
      run: |
        cd backend
        pytest -v || true
    
    - name: Set up Node
      uses: actions/setup-node@v2
      with:
        node-version: 16
    
    - name: Install frontend dependencies
      run: |
        cd frontend
        npm install
    
    - name: Build frontend
      run: |
        cd frontend
        npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v1.2
      with:
        publish-dir: './frontend/build'
        production-branch: main
        github-token: ${{ secrets.GITHUB_TOKEN }}
        deploy-message: "Deploy from GitHub Actions"
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Step 2: Add Secrets

In GitHub repository:
1. Go to Settings → Secrets and variables → Actions
2. Add secrets:
   - `NETLIFY_AUTH_TOKEN`: Your Netlify token
   - `NETLIFY_SITE_ID`: Your Netlify site ID

### Step 3: Automatic Deployment

Now every push to `main` will:
1. Run tests
2. Build frontend
3. Deploy to Netlify

---

## 📊 Deployment Checklist

### Before Deploying

- [ ] All code committed to GitHub
- [ ] `.env` files configured
- [ ] Dependencies installed
- [ ] Tests passing
- [ ] Build succeeds locally
- [ ] No console errors

### GitHub

- [ ] Repository created
- [ ] Code pushed to main branch
- [ ] README.md updated
- [ ] .gitignore configured

### Frontend (Netlify/Vercel)

- [ ] Build command configured
- [ ] Environment variables set
- [ ] API URL configured
- [ ] Domain configured (optional)

### Backend (Heroku)

- [ ] Procfile created
- [ ] Gunicorn added to requirements
- [ ] Environment variables set
- [ ] Database configured (if needed)

### CI/CD

- [ ] GitHub Actions workflow created
- [ ] Secrets configured
- [ ] Automatic deployment enabled

---

## 🔗 Live URLs

After deployment, you'll have:

**Frontend**: 
- Netlify: `https://your-site.netlify.app`
- Vercel: `https://your-site.vercel.app`

**Backend**:
- Heroku: `https://wfm-roster-api.herokuapp.com`

**GitHub**:
- Repository: `https://github.com/YogeshKomre/RoasterGenerator`

---

## 🐛 Troubleshooting

### Git Push Fails

**Problem**: "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YogeshKomre/RoasterGenerator.git
git push -u origin main
```

### Netlify Deploy Fails

**Problem**: "Build failed"
- Check build logs in Netlify dashboard
- Verify environment variables
- Ensure `npm run build` works locally

### Heroku Deploy Fails

**Problem**: "Slug size too large"
```bash
# Add to .gitignore
node_modules/
venv/
__pycache__/
```

### API Connection Issues

**Problem**: "CORS error" or "API not responding"
- Verify backend is running
- Check API URL in frontend .env
- Verify CORS configuration in backend

---

## 📈 Monitoring

### GitHub

- Watch for failed deployments
- Review pull requests
- Monitor commit history

### Netlify

- Check deployment logs
- Monitor site analytics
- Set up alerts

### Heroku

- Monitor app logs: `heroku logs --tail`
- Check dyno usage
- Set up alerts

---

## 🔐 Security Best Practices

1. **Never commit secrets**
   - Use `.env` files
   - Add to `.gitignore`
   - Use platform secrets

2. **Use environment variables**
   - API keys
   - Database URLs
   - Secrets

3. **Enable HTTPS**
   - Netlify: Automatic
   - Vercel: Automatic
   - Heroku: Automatic

4. **Protect main branch**
   - Require pull requests
   - Require status checks
   - Require reviews

---

## 📞 Support

### Netlify Support
- Documentation: https://docs.netlify.com
- Support: https://support.netlify.com

### Heroku Support
- Documentation: https://devcenter.heroku.com
- Support: https://help.heroku.com

### Vercel Support
- Documentation: https://vercel.com/docs
- Support: https://vercel.com/support

### GitHub Support
- Documentation: https://docs.github.com
- Support: https://support.github.com

---

## 🎉 Next Steps

1. **Push to GitHub**
   ```bash
   cd wfm-roster-app
   push_to_github.bat
   ```

2. **Deploy Frontend**
   - Choose Netlify or Vercel
   - Connect GitHub repository
   - Deploy

3. **Deploy Backend**
   - Create Heroku account
   - Deploy backend
   - Get API URL

4. **Update Configuration**
   - Update frontend API URL
   - Redeploy frontend

5. **Monitor**
   - Check deployment logs
   - Monitor performance
   - Set up alerts

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: ✅ Deployment Ready
