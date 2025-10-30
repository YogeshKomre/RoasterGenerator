# Installation Guide - WFM Roster Generator AI

## 📋 Prerequisites

Before installing, ensure you have:

### Required Software
- **Python 3.8 or higher** - Download from https://www.python.org/
- **Node.js 14 or higher** - Download from https://nodejs.org/
- **npm** (comes with Node.js)
- **Git** (optional, for version control)

### System Requirements
- **RAM**: Minimum 2GB (4GB recommended)
- **Disk Space**: 500MB free space
- **OS**: Windows, macOS, or Linux

### Verify Installation

**Check Python:**
```bash
python --version
# Should show Python 3.8+
```

**Check Node.js:**
```bash
node --version
npm --version
# Should show v14+
```

---

## 🚀 Installation Methods

### Method 1: Automated Setup (Windows) ⭐ RECOMMENDED

1. **Navigate to project directory:**
   ```bash
   cd wfm-roster-app
   ```

2. **Run setup script:**
   ```bash
   setup.bat
   ```

3. **Wait for completion** (5-10 minutes)

4. **Start application:**
   ```bash
   start.bat
   ```

✅ Done! Application will open automatically.

---

### Method 2: Manual Setup (All Platforms)

#### Step 1: Backend Installation

1. **Open Command Prompt/Terminal**

2. **Navigate to backend directory:**
   ```bash
   cd wfm-roster-app
   cd backend
   ```

3. **Create virtual environment:**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate.bat
   
   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

4. **Verify virtual environment is active:**
   - Windows: Should see `(venv)` in command prompt
   - macOS/Linux: Should see `(venv)` in terminal

5. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

6. **Verify installation:**
   ```bash
   pip list
   # Should show: fastapi, uvicorn, pandas, openpyxl, etc.
   ```

#### Step 2: Frontend Installation

1. **Open new Command Prompt/Terminal**

2. **Navigate to frontend directory:**
   ```bash
   cd wfm-roster-app
   cd frontend
   ```

3. **Install Node dependencies:**
   ```bash
   npm install
   ```

4. **Verify installation:**
   ```bash
   npm list
   # Should show react, @mui/material, axios, etc.
   ```

---

## ▶️ Starting the Application

### Option A: Automated Start (Windows)

```bash
cd wfm-roster-app
start.bat
```

### Option B: Manual Start

**Terminal 1 - Backend Server:**
```bash
cd wfm-roster-app/backend
venv\Scripts\activate.bat  # Windows
# source venv/bin/activate  # macOS/Linux
python main.py
```

**Terminal 2 - Frontend Development Server:**
```bash
cd wfm-roster-app/frontend
npm start
```

### Verify Servers Are Running

**Backend:**
- Open browser and go to: http://localhost:8000
- Should see FastAPI documentation
- Or check: http://localhost:8000/docs

**Frontend:**
- Browser should automatically open: http://localhost:3000
- Should see "WFM Roster Generator AI" title

---

## 🔧 Configuration

### Backend Configuration

1. **Create .env file** (optional):
   ```bash
   cd backend
   copy .env.example .env
   ```

2. **Edit .env file:**
   ```
   API_HOST=0.0.0.0
   API_PORT=8000
   API_RELOAD=true
   UPLOAD_FOLDER=uploads
   ```

### Frontend Configuration

1. **Create .env file** (optional):
   ```bash
   cd frontend
   copy .env.example .env
   ```

2. **Edit .env file:**
   ```
   REACT_APP_API_URL=http://localhost:8000/api
   ```

---

## ✅ Verification Checklist

After installation, verify everything works:

- [ ] Backend server starts without errors
- [ ] Frontend app loads in browser
- [ ] Can upload CSV file
- [ ] Can see data preview
- [ ] Can generate roster
- [ ] Can download Excel file
- [ ] Excel file opens correctly
- [ ] No console errors in browser

---

## 🐛 Troubleshooting

### Python Installation Issues

**Problem: "python command not found"**
```
Solution:
1. Reinstall Python from https://www.python.org/
2. During installation, CHECK "Add Python to PATH"
3. Restart Command Prompt
4. Try: python --version
```

**Problem: "pip command not found"**
```
Solution:
1. Python should include pip automatically
2. Try: python -m pip --version
3. If still fails, reinstall Python
```

### Node.js Installation Issues

**Problem: "node command not found"**
```
Solution:
1. Reinstall Node.js from https://nodejs.org/
2. Choose LTS version
3. Restart Command Prompt
4. Try: node --version
```

**Problem: "npm install fails"**
```
Solution:
1. Clear npm cache: npm cache clean --force
2. Delete node_modules folder: rm -rf node_modules
3. Delete package-lock.json: rm package-lock.json
4. Try again: npm install
```

### Virtual Environment Issues

**Problem: "venv not activating"**
```
Windows:
- Use: venv\Scripts\activate.bat (not activate)
- Check path is correct
- Try: python -m venv venv (recreate)

macOS/Linux:
- Use: source venv/bin/activate
- Check path is correct
```

**Problem: "ModuleNotFoundError"**
```
Solution:
1. Ensure virtual environment is activated
2. Run: pip install -r requirements.txt
3. Verify: pip list
```

### Port Already in Use

**Problem: "Address already in use"**
```
Backend (Port 8000):
- Windows: netstat -ano | findstr :8000
- Kill process: taskkill /PID <PID> /F
- Or change port in main.py

Frontend (Port 3000):
- Windows: netstat -ano | findstr :3000
- Kill process: taskkill /PID <PID> /F
- Or use: PORT=3001 npm start
```

### CORS Errors

**Problem: "CORS error in browser console"**
```
Solution:
1. Ensure backend is running on http://localhost:8000
2. Ensure frontend is running on http://localhost:3000
3. Check backend CORS configuration in main.py
4. Restart both servers
```

### File Upload Issues

**Problem: "File upload fails"**
```
Solution:
1. Check file format (must be .csv or .xlsx)
2. Verify file has required columns: Date, Time, Demand
3. Check file size (max 10MB)
4. Try sample_demand.csv first
5. Check uploads folder permissions
```

### Memory Issues

**Problem: "Application runs slowly or crashes"**
```
Solution:
1. Close other applications
2. Reduce file size
3. Reduce number of agents
4. Restart servers
5. Check available RAM: Task Manager (Windows)
```

---

## 🔄 Updating Dependencies

### Update Python Packages

```bash
cd backend
venv\Scripts\activate.bat  # Activate virtual environment
pip install --upgrade -r requirements.txt
```

### Update Node Packages

```bash
cd frontend
npm update
```

---

## 🗑️ Uninstallation

### Remove Backend

```bash
cd backend
# Delete virtual environment
rmdir /s venv  # Windows
rm -rf venv    # macOS/Linux
```

### Remove Frontend

```bash
cd frontend
# Delete node modules
rmdir /s node_modules  # Windows
rm -rf node_modules    # macOS/Linux
```

### Clean Up

```bash
# Delete generated files
rmdir /s uploads  # Windows
rm -rf uploads    # macOS/Linux
```

---

## 📱 Platform-Specific Notes

### Windows

- Use `python` command (not `python3`)
- Use backslashes in paths: `backend\venv\Scripts\activate.bat`
- Use `.bat` files for automation
- Task Manager to check running processes

### macOS

- Use `python3` command
- Use forward slashes in paths: `backend/venv/bin/activate`
- Use Terminal application
- Activity Monitor to check processes

### Linux

- Use `python3` command
- Use forward slashes in paths
- Use Terminal
- Use `ps` command to check processes

---

## 🚀 Next Steps

After successful installation:

1. **Read QUICKSTART.md** for first-time usage
2. **Review sample_demand.csv** for data format
3. **Try uploading sample data**
4. **Generate your first roster**
5. **Download and review Excel file**

---

## 📞 Support

If you encounter issues:

1. **Check this guide** - Most common issues are covered
2. **Review error messages** - They often indicate the problem
3. **Check README.md** - For general information
4. **Review DEPLOYMENT.md** - For advanced configuration

---

## ✨ Tips for Success

1. **Use Python 3.8+** - Older versions may have compatibility issues
2. **Use Node.js LTS** - More stable than latest version
3. **Activate virtual environment** - Always do this before running backend
4. **Keep both servers running** - Frontend needs backend API
5. **Use sample data first** - Test with provided CSV before using your own
6. **Check browser console** - For frontend errors (F12)
7. **Check terminal output** - For backend errors

---

## 🎉 Congratulations!

You've successfully installed WFM Roster Generator AI!

**Next:** Open http://localhost:3000 and start generating rosters!

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: ✅ Installation Guide Complete
