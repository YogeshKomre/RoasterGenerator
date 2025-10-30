# Getting Started - WFM Roster Generator AI

## 🎯 Your Complete Setup Checklist

Follow this step-by-step guide to get your WFM Roster Generator up and running in minutes!

---

## ✅ Pre-Installation Checklist

Before you start, verify you have:

- [ ] Python 3.8 or higher installed
  - Check: Open Command Prompt and type `python --version`
  - If not installed: Download from https://www.python.org/
  
- [ ] Node.js 14 or higher installed
  - Check: Open Command Prompt and type `node --version`
  - If not installed: Download from https://nodejs.org/
  
- [ ] At least 500MB free disk space
  
- [ ] Administrator access (for Windows)

---

## 🚀 Installation (Choose One Method)

### ⭐ Method 1: Automated Setup (Recommended for Windows)

**Time Required: 5-10 minutes**

1. **Open Command Prompt**
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to project:**
   ```bash
   cd wfm-roster-app
   ```

3. **Run setup script:**
   ```bash
   setup.bat
   ```

4. **Wait for completion**
   - Script will install all dependencies automatically
   - You'll see progress messages

5. **Start the application:**
   ```bash
   start.bat
   ```

✅ **Done!** Two browser windows will open automatically.

---

### Method 2: Manual Setup (All Platforms)

**Time Required: 10-15 minutes**

#### Backend Setup

1. **Open Command Prompt/Terminal**

2. **Navigate to backend:**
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

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Start backend server:**
   ```bash
   python main.py
   ```

   ✅ You should see: `Uvicorn running on http://127.0.0.1:8000`

#### Frontend Setup (New Terminal)

1. **Open new Command Prompt/Terminal**

2. **Navigate to frontend:**
   ```bash
   cd wfm-roster-app
   cd frontend
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start frontend:**
   ```bash
   npm start
   ```

   ✅ Browser will open automatically at http://localhost:3000

---

## 📱 Verify Installation

### Check Backend
- Open browser: http://localhost:8000
- Should see FastAPI documentation
- Or visit: http://localhost:8000/docs

### Check Frontend
- Should see: "WFM Roster Generator AI" title
- Should see upload area and configuration panel
- No red error messages in browser

### If Something's Wrong
- See [INSTALLATION.md](INSTALLATION.md) for troubleshooting
- Check that both servers are running
- Verify ports 8000 and 3000 are available

---

## 🎓 First-Time Usage (5 Minutes)

### Step 1: Prepare Sample Data ✅

A sample file is included: `sample_demand.csv`

**What it contains:**
- Demand data for 3 days
- 30-minute intervals
- Realistic demand patterns

### Step 2: Upload Data 📤

1. **Click the upload area** (or drag-and-drop)
2. **Select `sample_demand.csv`**
3. **Wait for preview** (should show first 5 rows)

### Step 3: Configure Settings ⚙️

1. **Available Agents**: Set to `10`
2. **Shift Length**: Keep as `9` hours
3. **Break Duration**: Keep as `30` minutes

### Step 4: Generate Roster 🚀

1. **Click "Generate Roster" button**
2. **Wait for processing** (usually 2-5 seconds)
3. **See results** with statistics

### Step 5: Download Excel 📥

1. **Click "Download Roster (Excel)"**
2. **File will download** as `roster_*.xlsx`
3. **Open in Excel** to view formatted roster

✅ **Congratulations!** You've generated your first roster!

---

## 📊 Understanding Your Roster

### Excel File Contents

**Sheet 1: Roster**
- Time Slot: When the shift is scheduled
- Agents Assigned: How many agents work this slot
- Agent IDs: Which agents are assigned
- Demand Met: Whether demand is satisfied

**Sheet 2: Agent Summary**
- Agent ID: Agent number
- Shifts Assigned: Number of shifts worked
- Total Hours: Total working hours

### What the Algorithm Does

✅ **Ensures 100% Coverage**
- Every time slot has required agents
- No under-staffing or over-staffing

✅ **Fair Distribution**
- Agents work roughly equal hours
- Workload is balanced

✅ **Respects Constraints**
- 5 days working + 2 days off per agent
- 9-hour shifts with breaks
- No excessive overtime

---

## 🎨 UI Features Explained

### Upload Section
- **Drag & Drop**: Click or drag CSV/Excel files
- **File Format**: Must have Date, Time, Demand columns
- **Preview**: Shows first 5 rows after upload

### Configuration Panel
- **Available Agents**: Total workforce size
- **Shift Length**: Hours per shift (typically 9)
- **Break Duration**: Minutes of breaks per shift

### Data Preview Table
- Shows sample of your uploaded data
- Helps verify data quality
- Displays first 5 rows

### Generate Button
- Large, prominent button
- Shows loading state while processing
- Disabled until data is uploaded

### Results Card
- Shows generation statistics
- Displays total intervals and agents
- Provides download button

---

## 💡 Tips for Success

### Data Preparation
1. **Use CSV or Excel format**
2. **Required columns**: Date, Time, Demand
3. **Date format**: YYYY-MM-DD (e.g., 2024-11-01)
4. **Time format**: HH:MM (e.g., 09:00)
5. **Demand**: Integer numbers (e.g., 5, 6, 7)

### Configuration Tips
1. **Start with sample data** before using your own
2. **Adjust agent count** based on your workforce
3. **Keep shift length at 9 hours** (standard)
4. **Keep breaks at 30 minutes** (standard)

### Best Practices
1. **Validate data before uploading**
2. **Test with small datasets first**
3. **Review generated roster carefully**
4. **Keep backups of downloaded files**
5. **Use consistent date/time formats**

---

## 🔄 Common Workflows

### Workflow 1: Quick Test
1. Run `start.bat`
2. Upload `sample_demand.csv`
3. Click "Generate Roster"
4. Download Excel file
5. **Time: 2 minutes**

### Workflow 2: Custom Data
1. Prepare your CSV file
2. Run `start.bat`
3. Upload your file
4. Adjust agent count
5. Generate roster
6. Download and review
7. **Time: 5-10 minutes**

### Workflow 3: Multiple Scenarios
1. Generate roster with 10 agents
2. Download and save
3. Generate roster with 15 agents
4. Download and save
5. Compare results
6. **Time: 10 minutes**

---

## 🐛 Quick Troubleshooting

### "Port 8000 already in use"
```bash
# Solution: Change port in backend/main.py
# Or close the application using port 8000
```

### "npm install fails"
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### "File upload fails"
```
Check:
1. File is .csv or .xlsx
2. File has Date, Time, Demand columns
3. File size is less than 10MB
4. Date format is YYYY-MM-DD
```

### "Roster generation fails"
```
Check:
1. Agent count is at least 1
2. Data has valid demand values
3. Backend server is running
4. No console errors (F12 in browser)
```

**For more help:** See [INSTALLATION.md](INSTALLATION.md)

---

## 📚 Documentation Guide

| Document | Purpose | Read When |
|----------|---------|-----------|
| [QUICKSTART.md](QUICKSTART.md) | Quick setup | First time |
| [INSTALLATION.md](INSTALLATION.md) | Detailed install | Having issues |
| [README.md](README.md) | Full features | Want details |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production setup | Going live |
| [TESTING.md](TESTING.md) | Testing guide | QA/Development |
| [INDEX.md](INDEX.md) | Doc index | Finding info |

---

## 🎯 Next Steps

### After First Success
1. ✅ Try with your own data
2. ✅ Adjust configuration parameters
3. ✅ Review generated rosters
4. ✅ Understand the algorithm
5. ✅ Plan for production deployment

### For Production Use
1. Read [DEPLOYMENT.md](DEPLOYMENT.md)
2. Choose deployment platform
3. Configure environment variables
4. Deploy to cloud
5. Set up monitoring

### For Development
1. Read [TESTING.md](TESTING.md)
2. Understand the code structure
3. Review scheduling algorithm
4. Plan enhancements
5. Contribute improvements

---

## ✨ Key Features Recap

✅ **Upload Demand Data**
- CSV and Excel support
- Data validation
- Real-time preview

✅ **Generate Rosters**
- Intelligent scheduling
- 100% coverage guarantee
- Fair workload distribution

✅ **Download Results**
- Professional Excel format
- Multiple sheets
- Formatted styling

✅ **Easy Configuration**
- Adjustable parameters
- Flexible constraints
- User-friendly interface

---

## 🎉 You're All Set!

**Congratulations!** You now have a fully functional WFM Roster Generator!

### Quick Links
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs
- **Sample Data**: `sample_demand.csv`

### Need Help?
- Check [INSTALLATION.md](INSTALLATION.md) for troubleshooting
- Review [README.md](README.md) for features
- See [INDEX.md](INDEX.md) for all documentation

---

## 📞 Support

### Common Issues
- **Installation**: See [INSTALLATION.md](INSTALLATION.md)
- **Usage**: See [README.md](README.md)
- **Deployment**: See [DEPLOYMENT.md](DEPLOYMENT.md)

### Getting Help
1. Check relevant documentation
2. Review error messages carefully
3. Try sample data first
4. Verify all prerequisites

---

## 🚀 Ready to Get Started?

### For Windows Users:
```bash
cd wfm-roster-app
setup.bat
start.bat
```

### For macOS/Linux Users:
```bash
cd wfm-roster-app/backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py

# In new terminal:
cd wfm-roster-app/frontend
npm install
npm start
```

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: ✅ Ready to Use

**Happy Roster Generating! 🎉**
