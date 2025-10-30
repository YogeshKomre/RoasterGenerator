# WFM Roster Generator AI

A comprehensive Workforce Management (WFM) roster generation tool that automatically creates optimal schedules based on demand patterns and agent constraints.

## Features

✨ **Key Capabilities:**
- **Automated Roster Generation**: Creates optimal schedules ensuring 100% interval coverage
- **Demand-Based Scheduling**: Matches agent availability to demand for each 30-minute interval
- **Agent Constraints**:
  - 5 days working + 2 consecutive days off per agent
  - Fixed 9-hour shifts with 2 breaks of 30 minutes each
  - Configurable shift length and break duration
- **File Management**:
  - Upload demand data via CSV or Excel files
  - Download generated rosters as Excel files with professional formatting
- **Beautiful UI**: Modern, responsive interface with Material-UI
- **Real-time Preview**: View data before generating rosters

## Project Structure

```
wfm-roster-app/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── uploads/             # Generated roster files
├── frontend/
│   ├── public/
│   │   └── index.html       # HTML entry point
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   ├── App.css          # Styling
│   │   ├── index.js         # React entry point
│   │   └── index.css        # Global styles
│   └── package.json         # Node dependencies
├── sample_demand.csv        # Sample data for testing
└── README.md               # This file
```

## Prerequisites

- **Python 3.8+**
- **Node.js 14+** and npm
- **Git** (optional)

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
venv\Scripts\activate  # On Windows
# source venv/bin/activate  # On macOS/Linux
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

## Running the Application

### Start the Backend Server

From the `backend` directory:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Start the Frontend Development Server

From the `frontend` directory:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage Guide

### Step 1: Prepare Your Demand Data

Create a CSV or Excel file with the following columns:
- **Date**: Format YYYY-MM-DD (e.g., 2024-11-01)
- **Time**: Format HH:MM (e.g., 09:00)
- **Demand**: Number of agents needed (integer)

Example:
```
Date,Time,Demand
2024-11-01,09:00,5
2024-11-01,09:30,6
2024-11-01,10:00,7
```

A sample file is provided: `sample_demand.csv`

### Step 2: Upload Demand Data

1. Click the upload area or drag-and-drop your CSV/Excel file
2. The system will validate and preview the data
3. You'll see the first 5 rows in the preview table

### Step 3: Configure Parameters

- **Available Agents**: Total number of agents in your workforce
- **Shift Length**: Duration of each shift in hours (default: 9)
- **Break Duration**: Total break time per shift in minutes (default: 30)

### Step 4: Generate Roster

1. Click the "Generate Roster" button
2. The system will create an optimized schedule
3. View the statistics showing total intervals and agents assigned

### Step 5: Download Roster

1. Click "Download Roster (Excel)" button
2. The Excel file will be downloaded with:
   - **Roster Sheet**: Complete schedule with time slots and assigned agents
   - **Agent Summary Sheet**: Summary of shifts and hours per agent

## Excel Output Format

The generated roster Excel file includes:

### Roster Sheet
| Time Slot | Agents Assigned | Agent IDs | Demand Met |
|-----------|-----------------|-----------|-----------|
| 2024-11-01 09:00 | 5 | Agent 1, Agent 2, ... | 5 |

### Agent Summary Sheet
| Agent ID | Shifts Assigned | Total Hours |
|----------|-----------------|-------------|
| Agent 1 | 48 | 24.0 |

## Scheduling Algorithm

The roster generation algorithm ensures:

1. **100% Coverage**: Every time interval has the required number of agents
2. **Fair Distribution**: Workload is evenly distributed among agents
3. **Constraint Compliance**:
   - Each agent works maximum 5 days per week
   - Each agent gets 2 consecutive days off per week
   - Shift length and breaks are respected

## API Endpoints

### Upload File
```
POST /api/upload
Content-Type: multipart/form-data
Body: file (CSV or Excel)

Response:
{
  "file_id": "uuid.csv",
  "data": [...],
  "total_rows": 100
}
```

### Generate Roster
```
POST /api/generate-roster
Content-Type: application/json
Body: {
  "demand_data": [...],
  "agent_count": 10,
  "shift_length": 9,
  "break_duration": 30
}

Response:
{
  "success": true,
  "roster_file": "roster_uuid.xlsx",
  "total_intervals": 100,
  "agents_count": 10,
  "summary": "..."
}
```

### Download Roster
```
GET /api/download/{file_path}

Response: Binary Excel file
```

## Styling & Theme

- **Primary Color**: Dark Blue (#1F4E78)
- **Background**: White
- **Text**: Dark Blue
- **Accent**: Light gradients for visual appeal

## Troubleshooting

### Port Already in Use
If port 8000 or 3000 is already in use:

**Backend:**
```bash
python -m uvicorn main:app --port 8001
```

**Frontend:**
```bash
PORT=3001 npm start
```

### CORS Errors
The backend is configured to accept requests from any origin. If you still see CORS errors, ensure:
1. Backend is running on `http://localhost:8000`
2. Frontend is running on `http://localhost:3000`

### File Upload Issues
- Ensure file is in CSV or Excel format
- Check that required columns exist: Date, Time, Demand
- File size should be reasonable (< 10MB)

## Performance Considerations

- **Large Datasets**: For files with >10,000 rows, processing may take a few seconds
- **Agent Count**: Optimal performance with 5-100 agents
- **Time Intervals**: Supports up to 1000+ intervals per day

## Future Enhancements

- 🎯 Advanced constraint handling (skill-based scheduling)
- 📊 Analytics dashboard with KPIs
- 🔄 Real-time schedule adjustments
- 👥 Multi-team management
- 📱 Mobile app support
- 🔐 User authentication and role-based access

## Support & Feedback

For issues, suggestions, or feedback, please create an issue or contact the development team.

## License

This project is proprietary software. All rights reserved.

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: Production Ready ✅
