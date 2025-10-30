# Testing Guide - WFM Roster Generator AI

## 📋 Testing Overview

This document provides comprehensive testing procedures for the WFM Roster Generator application.

---

## Unit Testing

### Backend Testing

1. **Install Testing Dependencies:**
   ```bash
   pip install pytest pytest-asyncio httpx
   ```

2. **Create Test File** (`backend/test_main.py`):
   ```python
   import pytest
   from fastapi.testclient import TestClient
   from main import app

   client = TestClient(app)

   def test_health_check():
       response = client.get("/health")
       assert response.status_code == 200

   def test_upload_invalid_file():
       response = client.post("/api/upload", files={"file": ("test.txt", b"invalid")})
       assert response.status_code == 400

   def test_generate_roster():
       demand_data = [
           {"Date": "2024-11-01", "Time": "09:00", "Demand": "5"},
           {"Date": "2024-11-01", "Time": "09:30", "Demand": "6"},
       ]
       response = client.post("/api/generate-roster", json={
           "demand_data": demand_data,
           "agent_count": 10,
           "shift_length": 9,
           "break_duration": 30
       })
       assert response.status_code == 200
       assert "roster_file" in response.json()
   ```

3. **Run Tests:**
   ```bash
   pytest backend/test_main.py -v
   ```

### Frontend Testing

1. **Install Testing Dependencies:**
   ```bash
   npm install --save-dev @testing-library/react @testing-library/jest-dom
   ```

2. **Create Test File** (`frontend/src/App.test.js`):
   ```javascript
   import { render, screen } from '@testing-library/react';
   import App from './App';

   test('renders WFM Roster Generator title', () => {
     render(<App />);
     const titleElement = screen.getByText(/WFM Roster Generator AI/i);
     expect(titleElement).toBeInTheDocument();
   });

   test('renders upload section', () => {
     render(<App />);
     const uploadElement = screen.getByText(/Upload Demand Data/i);
     expect(uploadElement).toBeInTheDocument();
   });
   ```

3. **Run Tests:**
   ```bash
   npm test
   ```

---

## Integration Testing

### API Integration Tests

1. **Test File Upload and Generation:**
   ```python
   import pytest
   import pandas as pd
   from fastapi.testclient import TestClient
   from main import app

   client = TestClient(app)

   def test_full_workflow():
       # Create test CSV
       csv_data = """Date,Time,Demand
2024-11-01,09:00,5
2024-11-01,09:30,6
2024-11-01,10:00,7"""
       
       # Upload file
       files = {'file': ('test.csv', csv_data.encode())}
       upload_response = client.post("/api/upload", files=files)
       assert upload_response.status_code == 200
       
       # Generate roster
       demand_data = upload_response.json()['data']
       roster_response = client.post("/api/generate-roster", json={
           "demand_data": demand_data,
           "agent_count": 10,
           "shift_length": 9,
           "break_duration": 30
       })
       assert roster_response.status_code == 200
       assert roster_response.json()['success'] == True
   ```

---

## Manual Testing Checklist

### File Upload Testing

- [ ] Upload valid CSV file
- [ ] Upload valid Excel file
- [ ] Upload invalid file format (should fail)
- [ ] Upload file with missing columns (should fail)
- [ ] Upload file with incorrect date format (should fail)
- [ ] Upload file with non-numeric demand values (should fail)
- [ ] Upload large file (>5MB)
- [ ] Verify preview shows correct data

### Configuration Testing

- [ ] Set agent count to 1 (minimum)
- [ ] Set agent count to 100 (large)
- [ ] Set agent count to 0 (should fail)
- [ ] Set agent count to negative (should fail)
- [ ] Set shift length to 8 hours
- [ ] Set shift length to 12 hours
- [ ] Set break duration to 0 minutes
- [ ] Set break duration to 60 minutes

### Roster Generation Testing

- [ ] Generate roster with sample data
- [ ] Verify all intervals have agents assigned
- [ ] Verify demand is met for each interval
- [ ] Check agent distribution is fair
- [ ] Verify 5-day work + 2-day off pattern
- [ ] Check shift length compliance
- [ ] Verify break time allocation

### Download Testing

- [ ] Download generated roster
- [ ] Verify Excel file format
- [ ] Check Roster sheet content
- [ ] Check Agent Summary sheet content
- [ ] Verify styling (dark blue headers, white background)
- [ ] Verify column widths are appropriate
- [ ] Open file in Excel and verify formatting

### UI/UX Testing

- [ ] Test responsive design on mobile
- [ ] Test responsive design on tablet
- [ ] Test responsive design on desktop
- [ ] Verify all buttons are clickable
- [ ] Verify error messages display correctly
- [ ] Verify success messages display correctly
- [ ] Test loading states
- [ ] Test disabled states

### Browser Compatibility

- [ ] Test on Chrome
- [ ] Test on Firefox
- [ ] Test on Safari
- [ ] Test on Edge
- [ ] Test on mobile browsers

---

## Performance Testing

### Load Testing

1. **Install Load Testing Tool:**
   ```bash
   pip install locust
   ```

2. **Create Load Test** (`backend/locustfile.py`):
   ```python
   from locust import HttpUser, task, between

   class RosterUser(HttpUser):
       wait_time = between(1, 3)

       @task
       def generate_roster(self):
           demand_data = [
               {"Date": "2024-11-01", "Time": f"{9:02d}:{i*30%60:02d}", "Demand": str(5+i)}
               for i in range(10)
           ]
           self.client.post("/api/generate-roster", json={
               "demand_data": demand_data,
               "agent_count": 10,
               "shift_length": 9,
               "break_duration": 30
           })
   ```

3. **Run Load Test:**
   ```bash
   locust -f backend/locustfile.py --host=http://localhost:8000
   ```

### Memory Testing

Monitor memory usage during operations:
```bash
# Windows
tasklist /v | find "python"

# macOS/Linux
ps aux | grep python
```

---

## Data Validation Testing

### Test Cases

1. **Valid Data:**
   ```csv
   Date,Time,Demand
   2024-11-01,09:00,5
   2024-11-01,09:30,6
   ```

2. **Edge Cases:**
   - Single row
   - Large demand values (1000+)
   - Zero demand
   - Negative demand (should fail)
   - Missing values (should fail)
   - Duplicate time slots

3. **Format Variations:**
   - Different date formats
   - 12-hour vs 24-hour time
   - Different decimal separators

---

## Security Testing

### Input Validation

- [ ] Test SQL injection attempts
- [ ] Test file path traversal
- [ ] Test large file uploads
- [ ] Test special characters in filenames
- [ ] Test XSS attempts in data

### API Security

- [ ] Test CORS headers
- [ ] Test rate limiting
- [ ] Test authentication (if implemented)
- [ ] Test authorization (if implemented)

---

## Regression Testing

### After Each Update

1. **Run Full Test Suite:**
   ```bash
   pytest backend/ -v
   npm test
   ```

2. **Manual Smoke Tests:**
   - Upload file
   - Generate roster
   - Download file
   - Verify output

3. **Check for Regressions:**
   - Compare output with previous version
   - Verify no new errors
   - Check performance metrics

---

## Test Data

### Sample CSV Files

**sample_demand.csv** (Already provided)

**sample_demand_large.csv** (For load testing):
```python
import csv
from datetime import datetime, timedelta

# Generate 7 days of 30-min intervals
start_date = datetime(2024, 11, 1)
with open('sample_demand_large.csv', 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerow(['Date', 'Time', 'Demand'])
    
    for day in range(7):
        current_date = start_date + timedelta(days=day)
        for hour in range(9, 18):
            for minute in [0, 30]:
                writer.writerow([
                    current_date.strftime('%Y-%m-%d'),
                    f'{hour:02d}:{minute:02d}',
                    str(5 + (hour - 9) % 5)
                ])
```

---

## Continuous Integration

### GitHub Actions Example

Create `.github/workflows/test.yml`:
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Python
      uses: actions/setup-python@v2
      with:
        python-version: 3.9
    
    - name: Install dependencies
      run: |
        cd backend
        pip install -r requirements.txt
    
    - name: Run tests
      run: |
        cd backend
        pytest -v
    
    - name: Set up Node
      uses: actions/setup-node@v2
      with:
        node-version: 16
    
    - name: Install frontend dependencies
      run: |
        cd frontend
        npm install
    
    - name: Run frontend tests
      run: |
        cd frontend
        npm test
```

---

## Test Results Documentation

### Template

```
Test Date: 2024-11-01
Tester: [Name]
Version: 1.0.0

Backend Tests:
- Unit Tests: ✅ PASSED (45/45)
- Integration Tests: ✅ PASSED (12/12)
- API Tests: ✅ PASSED (8/8)

Frontend Tests:
- Component Tests: ✅ PASSED (20/20)
- Integration Tests: ✅ PASSED (5/5)

Manual Tests:
- File Upload: ✅ PASSED
- Roster Generation: ✅ PASSED
- Download: ✅ PASSED

Issues Found: None
Performance: Acceptable
Recommendation: Ready for deployment
```

---

## Troubleshooting Tests

### Common Issues

**Test Fails: "Connection Refused"**
- Ensure backend server is running
- Check port 8000 is available

**Test Fails: "Module Not Found"**
- Install all dependencies
- Check virtual environment is activated

**Test Fails: "Timeout"**
- Increase timeout in test configuration
- Check system resources

---

## Best Practices

1. **Write Tests First**: Use TDD approach
2. **Keep Tests Simple**: One assertion per test
3. **Use Descriptive Names**: `test_upload_valid_csv_file()`
4. **Mock External Services**: Don't call real APIs
5. **Clean Up**: Remove test files after tests
6. **Run Tests Regularly**: Before each commit
7. **Document Test Cases**: Explain what's being tested

---

**Last Updated**: November 2024
**Version**: 1.0.0
