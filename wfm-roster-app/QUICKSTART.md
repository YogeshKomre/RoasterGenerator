# Quick Start Guide - WFM Roster Generator AI

## 🚀 Get Started in 5 Minutes

### Option 1: Automated Setup (Windows)

1. **Run the setup script:**
   ```bash
   setup.bat
   ```
   This will automatically:
   - Create Python virtual environment
   - Install all backend dependencies
   - Install all frontend dependencies

2. **Start the application:**
   ```bash
   start.bat
   ```
   This will open two terminals:
   - Backend server on `http://localhost:8000`
   - Frontend app on `http://localhost:3000`

### Option 2: Manual Setup

#### Backend Setup

1. Open Command Prompt and navigate to the project:
   ```bash
   cd wfm-roster-app
   cd backend
   ```

2. Create virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate.bat
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the server:
   ```bash
   python main.py
   ```
   ✅ Backend running at `http://localhost:8000`

#### Frontend Setup (New Terminal)

1. Navigate to frontend:
   ```bash
   cd wfm-roster-app
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the app:
   ```bash
   npm start
   ```
   ✅ Frontend running at `http://localhost:3000`

---

## 📝 First Time Usage

### Step 1: Prepare Sample Data

A sample CSV file is included: `sample_demand.csv`

**File Format:**
```
Date,Time,Demand
2024-11-01,09:00,5
2024-11-01,09:30,6
2024-11-01,10:00,7
```

### Step 2: Upload Data

1. Open `http://localhost:3000` in your browser
2. Click the upload area
3. Select `sample_demand.csv`
4. View the preview of your data

### Step 3: Configure Settings

- **Available Agents**: 10 (or your workforce size)
- **Shift Length**: 9 hours (default)
- **Break Duration**: 30 minutes (default)

### Step 4: Generate Roster

1. Click "Generate Roster" button
2. Wait for processing (usually 2-5 seconds)
3. See the generated statistics

### Step 5: Download

1. Click "Download Roster (Excel)"
2. Open the Excel file to view:
   - **Roster Sheet**: Complete schedule
   - **Agent Summary**: Hours per agent

---

## 🎨 UI Overview

### Header
- **Title**: WFM Roster Generator AI
- **Dark Blue Theme**: Professional appearance

### Main Sections

1. **Upload Section** (Left)
   - Drag & drop file upload
   - Supports CSV and Excel files
   - Shows upload status

2. **Configuration** (Right)
   - Agent count input
   - Shift length setting
   - Break duration setting

3. **Data Preview** (Full Width)
   - Shows first 5 rows of uploaded data
   - Helps verify data quality

4. **Generate Button** (Full Width)
   - Large, prominent button
   - Shows loading state
   - Disabled until data is uploaded

5. **Results Card** (Full Width)
   - Shows generation statistics
   - Download button for Excel file

---

## 📊 Sample Data Format

### Minimum Requirements
- At least 2 columns: Date, Time, Demand
- Date format: YYYY-MM-DD
- Time format: HH:MM (24-hour)
- Demand: Integer values

### Example Data
```csv
Date,Time,Demand
2024-11-01,09:00,5
2024-11-01,09:30,6
2024-11-01,10:00,7
2024-11-01,10:30,8
2024-11-01,11:00,7
2024-11-01,11:30,6
2024-11-01,12:00,5
```

---

## ⚙️ Configuration Guide

### Available Agents
- Minimum: 1
- Recommended: 5-100
- Enter your total workforce count

### Shift Length
- Default: 9 hours
- Typical range: 8-12 hours
- Affects break schedules

### Break Duration
- Default: 30 minutes (2 × 15 min breaks)
- Typical range: 15-60 minutes
- Total break time per shift

---

## 🔧 Troubleshooting

### Backend Won't Start
```
Error: Port 8000 already in use
Solution: Change port in main.py or stop other services
```

### Frontend Won't Start
```
Error: Port 3000 already in use
Solution: Run: PORT=3001 npm start
```

### File Upload Fails
```
Error: File must be CSV or Excel
Solution: Ensure file is .csv or .xlsx format
```

### Missing Columns
```
Error: CSV must contain 'Date', 'Time', and 'Demand' columns
Solution: Check your CSV headers match exactly
```

---

## 📱 Browser Compatibility

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)

---

## 💡 Tips & Tricks

1. **Bulk Upload**: Use Excel to create demand data, export as CSV
2. **Multiple Scenarios**: Generate rosters with different agent counts
3. **Data Validation**: Preview data before generating to catch errors
4. **Keep Backups**: Save downloaded rosters for reference

---

## 📞 Support

For issues or questions:
1. Check the main README.md
2. Review error messages carefully
3. Verify file format and data
4. Ensure both servers are running

---

**Ready to generate your first roster? Let's go! 🎉**
