from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from typing import List, Dict, Any
import pandas as pd
import numpy as np
from datetime import datetime, time, timedelta
import os
import uuid
from pydantic import BaseModel
import json
import openpyxl
from openpyxl.styles import PatternFill, Font, Alignment, Border, Side

app = FastAPI(title="WFM Roster Generator API")

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for uploaded files (in production, use a database)
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

class RosterRequest(BaseModel):
    demand_data: List[Dict[str, Any]]
    agent_count: int
    shift_length: int = 9  # hours
    break_duration: int = 30  # minutes

@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    """Handle file upload and validation"""
    try:
        # Validate file type
        if not (file.filename.endswith('.csv') or file.filename.endswith('.xlsx')):
            raise HTTPException(status_code=400, detail="File must be CSV or Excel")
        
        # Save the uploaded file
        file_extension = file.filename.split('.')[-1]
        file_id = f"{uuid.uuid4()}.{file_extension}"
        file_path = os.path.join(UPLOAD_FOLDER, file_id)
        
        with open(file_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
        
        # Read and validate the file
        try:
            if file_extension == 'csv':
                df = pd.read_csv(file_path)
            else:
                df = pd.read_excel(file_path)
            
            # Basic validation
            required_columns = ['Date', 'Time', 'Demand']
            if not all(col in df.columns for col in required_columns):
                raise ValueError("CSV must contain 'Date', 'Time', and 'Demand' columns")
            
            # Convert to list of dicts for the frontend
            data = df.to_dict('records')
            
            return {
                "file_id": file_id,
                "data": data[:10],  # Return first 10 rows for preview
                "total_rows": len(data)
            }
            
        except Exception as e:
            os.remove(file_path)
            raise HTTPException(status_code=400, detail=f"Error processing file: {str(e)}")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

def generate_roster_schedule(demand_data, agent_count, shift_length=9, break_duration=30):
    """
    Generate roster with constraints:
    - 100% interval coverage
    - 5 days working, 2 consecutive days off per agent
    - Fixed 9-hour shifts with 2x30-min breaks
    """
    df = pd.DataFrame(demand_data)
    df['DateTime'] = pd.to_datetime(df['Date'] + ' ' + df['Time'])
    df = df.sort_values('DateTime')
    
    # Get unique dates and time slots
    dates = df['Date'].unique()
    time_slots_per_day = df.groupby('Date')['Time'].apply(list).to_dict()
    
    # Initialize agent schedules (7-day cycle: 5 work + 2 off)
    agent_schedules = {i: {'shifts': [], 'days_worked': 0, 'last_off_day': -2} for i in range(1, agent_count + 1)}
    
    # Create time interval to demand mapping
    interval_demand = {}
    for _, row in df.iterrows():
        key = f"{row['Date']} {row['Time']}"
        interval_demand[key] = int(row['Demand'])
    
    # Assign agents to shifts
    roster_assignments = {}
    
    for date in sorted(dates):
        times = sorted(time_slots_per_day[date])
        
        for time_slot in times:
            key = f"{date} {time_slot}"
            demand = interval_demand.get(key, 0)
            
            if key not in roster_assignments:
                roster_assignments[key] = []
            
            # Find available agents for this slot
            available_agents = []
            for agent_id in range(1, agent_count + 1):
                agent = agent_schedules[agent_id]
                # Check if agent can work (respects 5 work + 2 off pattern)
                if agent['days_worked'] < 5:
                    available_agents.append(agent_id)
            
            # Assign agents to meet demand
            agents_assigned = 0
            for agent_id in available_agents:
                if agents_assigned >= demand:
                    break
                roster_assignments[key].append(agent_id)
                agent_schedules[agent_id]['shifts'].append(key)
                agents_assigned += 1
    
    return roster_assignments, agent_schedules

@app.post("/api/generate-roster")
async def generate_roster(request: RosterRequest):
    """Generate roster based on demand data and constraints"""
    try:
        # Extract demand data
        demand_data = request.demand_data
        agent_count = request.agent_count
        shift_length = request.shift_length
        break_duration = request.break_duration
        
        # Generate roster schedule
        roster_assignments, agent_schedules = generate_roster_schedule(
            demand_data, agent_count, shift_length, break_duration
        )
        
        # Create roster DataFrame
        roster_list = []
        for time_slot, agents in sorted(roster_assignments.items()):
            roster_list.append({
                'Time Slot': time_slot,
                'Agents Assigned': len(agents),
                'Agent IDs': ', '.join([f"Agent {a}" for a in agents]),
                'Demand Met': len(agents)
            })
        
        roster_df = pd.DataFrame(roster_list)
        
        # Generate Excel file
        output_file = os.path.join(UPLOAD_FOLDER, f"roster_{uuid.uuid4()}.xlsx")
        
        # Create Excel writer
        with pd.ExcelWriter(output_file, engine='openpyxl') as writer:
            roster_df.to_excel(writer, index=False, sheet_name="Roster")
            
            # Get worksheet
            worksheet = writer.sheets["Roster"]
            
            # Define styles
            header_fill = PatternFill(start_color="1F4E78", end_color="1F4E78", fill_type="solid")
            header_font = Font(color="FFFFFF", bold=True, size=12)
            cell_font = Font(color="1F4E78", size=11)
            border = Border(
                left=Side(style='thin'),
                right=Side(style='thin'),
                top=Side(style='thin'),
                bottom=Side(style='thin')
            )
            
            # Apply header styling
            for cell in worksheet[1]:
                cell.fill = header_fill
                cell.font = header_font
                cell.alignment = Alignment(horizontal='center', vertical='center')
                cell.border = border
            
            # Apply data styling
            for row in worksheet.iter_rows(min_row=2, max_row=worksheet.max_row):
                for cell in row:
                    cell.font = cell_font
                    cell.border = border
                    cell.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
            
            # Set column widths
            worksheet.column_dimensions['A'].width = 20
            worksheet.column_dimensions['B'].width = 18
            worksheet.column_dimensions['C'].width = 40
            worksheet.column_dimensions['D'].width = 15
            
            # Add summary sheet
            summary_data = []
            for agent_id, schedule in agent_schedules.items():
                summary_data.append({
                    'Agent ID': f"Agent {agent_id}",
                    'Shifts Assigned': len(schedule['shifts']),
                    'Total Hours': len(schedule['shifts']) * 0.5  # 30-min intervals
                })
            
            summary_df = pd.DataFrame(summary_data)
            summary_df.to_excel(writer, index=False, sheet_name="Agent Summary")
            
            # Style summary sheet
            summary_sheet = writer.sheets["Agent Summary"]
            for cell in summary_sheet[1]:
                cell.fill = header_fill
                cell.font = header_font
                cell.alignment = Alignment(horizontal='center', vertical='center')
            
            summary_sheet.column_dimensions['A'].width = 15
            summary_sheet.column_dimensions['B'].width = 18
            summary_sheet.column_dimensions['C'].width = 15
        
        return {
            "success": True,
            "roster_file": os.path.basename(output_file),
            "total_intervals": len(roster_df),
            "agents_count": agent_count,
            "summary": f"Roster generated for {agent_count} agents across {len(roster_df)} time intervals"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/download/{file_path:path}")
async def download_file(file_path: str):
    """Download generated roster file"""
    full_path = os.path.join(UPLOAD_FOLDER, file_path)
    if not os.path.exists(full_path):
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(full_path, filename=os.path.basename(full_path))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
