import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  AppBar,
  Toolbar
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import GetAppIcon from '@mui/icons-material/GetApp';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import axios from 'axios';
import './App.css';

const API_BASE_URL = 'http://localhost:8000/api';

function App() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [demandData, setDemandData] = useState([]);
  const [agentCount, setAgentCount] = useState(10);
  const [shiftLength, setShiftLength] = useState(9);
  const [breakDuration, setBreakDuration] = useState(30);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [rosterFile, setRosterFile] = useState(null);
  const [rosterStats, setRosterStats] = useState(null);
  const [previewData, setPreviewData] = useState([]);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setUploadedFile(file.name);
      setDemandData(response.data.data);
      setPreviewData(response.data.data.slice(0, 5));
      setSuccess(`File uploaded successfully! Total rows: ${response.data.total_rows}`);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error uploading file');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRoster = async () => {
    if (!demandData || demandData.length === 0) {
      setError('Please upload a demand file first');
      return;
    }

    if (agentCount < 1) {
      setError('Agent count must be at least 1');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(`${API_BASE_URL}/generate-roster`, {
        demand_data: demandData,
        agent_count: parseInt(agentCount),
        shift_length: parseInt(shiftLength),
        break_duration: parseInt(breakDuration)
      });

      setRosterFile(response.data.roster_file);
      setRosterStats({
        total_intervals: response.data.total_intervals,
        agents_count: response.data.agents_count,
        summary: response.data.summary
      });
      setSuccess('Roster generated successfully!');
    } catch (err) {
      setError(err.response?.data?.detail || 'Error generating roster');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadRoster = async () => {
    if (!rosterFile) {
      setError('No roster file available for download');
      return;
    }

    try {
      const response = await axios.get(`${API_BASE_URL}/download/${rosterFile}`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', rosterFile);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Error downloading roster file');
    }
  };

  return (
    <div className="app">
      <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #1F4E78 0%, #2E5C8A 100%)' }}>
        <Toolbar>
          <Typography variant="h4" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: 1 }}>
            WFM Roster Generator AI
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Grid container spacing={3}>
          {/* Upload Section */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3, background: '#f5f5f5' }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#1F4E78' }}>
                📤 Upload Demand Data
              </Typography>
              <Box sx={{ border: '2px dashed #1F4E78', p: 3, textAlign: 'center', borderRadius: 2, mb: 2 }}>
                <input
                  type="file"
                  accept=".csv,.xlsx"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                  id="file-input"
                />
                <label htmlFor="file-input" style={{ cursor: 'pointer' }}>
                  <CloudUploadIcon sx={{ fontSize: 48, color: '#1F4E78', mb: 1 }} />
                  <Typography variant="body2" sx={{ color: '#1F4E78' }}>
                    Click to upload CSV or Excel file
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#666' }}>
                    (Required columns: Date, Time, Demand)
                  </Typography>
                </label>
              </Box>
              {uploadedFile && (
                <Alert severity="info">
                  ✓ File uploaded: <strong>{uploadedFile}</strong>
                </Alert>
              )}
            </Paper>
          </Grid>

          {/* Configuration Section */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3, background: '#f5f5f5' }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#1F4E78' }}>
                ⚙️ Configuration
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Available Agents"
                  type="number"
                  value={agentCount}
                  onChange={(e) => setAgentCount(e.target.value)}
                  fullWidth
                  variant="outlined"
                  inputProps={{ min: 1 }}
                  sx={{ '& .MuiOutlinedInput-root': { color: '#1F4E78' } }}
                />
                <TextField
                  label="Shift Length (hours)"
                  type="number"
                  value={shiftLength}
                  onChange={(e) => setShiftLength(e.target.value)}
                  fullWidth
                  variant="outlined"
                  inputProps={{ min: 1 }}
                  sx={{ '& .MuiOutlinedInput-root': { color: '#1F4E78' } }}
                />
                <TextField
                  label="Break Duration (minutes)"
                  type="number"
                  value={breakDuration}
                  onChange={(e) => setBreakDuration(e.target.value)}
                  fullWidth
                  variant="outlined"
                  inputProps={{ min: 0 }}
                  sx={{ '& .MuiOutlinedInput-root': { color: '#1F4E78' } }}
                />
              </Box>
            </Paper>
          </Grid>

          {/* Data Preview */}
          {previewData.length > 0 && (
            <Grid item xs={12}>
              <Paper elevation={3} sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#1F4E78' }}>
                  📊 Data Preview (First 5 rows)
                </Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ background: '#1F4E78' }}>
                        {previewData.length > 0 && Object.keys(previewData[0]).map((key) => (
                          <TableCell key={key} sx={{ color: 'white', fontWeight: 'bold' }}>
                            {key}
                          </TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {previewData.map((row, idx) => (
                        <TableRow key={idx}>
                          {Object.values(row).map((val, i) => (
                            <TableCell key={i} sx={{ color: '#1F4E78' }}>
                              {val}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          )}

          {/* Generate Button */}
          <Grid item xs={12}>
            <Button
              variant="contained"
              size="large"
              startIcon={loading ? <CircularProgress size={20} /> : <PlayArrowIcon />}
              onClick={handleGenerateRoster}
              disabled={loading || demandData.length === 0}
              sx={{
                background: 'linear-gradient(135deg, #1F4E78 0%, #2E5C8A 100%)',
                color: 'white',
                fontWeight: 'bold',
                py: 1.5,
                fontSize: '1rem',
                width: '100%',
                '&:hover': {
                  background: 'linear-gradient(135deg, #163d5c 0%, #1f4e78 100%)'
                }
              }}
            >
              {loading ? 'Generating Roster...' : 'Generate Roster'}
            </Button>
          </Grid>

          {/* Results Section */}
          {rosterStats && (
            <Grid item xs={12}>
              <Card elevation={3} sx={{ background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: '#1F4E78' }}>
                    ✅ Roster Generated Successfully
                  </Typography>
                  <Grid container spacing={2} sx={{ mb: 2 }}>
                    <Grid item xs={12} sm={6}>
                      <Box sx={{ p: 2, background: 'white', borderRadius: 1, border: '1px solid #1F4E78' }}>
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          Total Time Intervals
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F4E78' }}>
                          {rosterStats.total_intervals}
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Box sx={{ p: 2, background: 'white', borderRadius: 1, border: '1px solid #1F4E78' }}>
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          Agents Assigned
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F4E78' }}>
                          {rosterStats.agents_count}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                  <Typography variant="body2" sx={{ mb: 2, color: '#1F4E78' }}>
                    {rosterStats.summary}
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<GetAppIcon />}
                    onClick={handleDownloadRoster}
                    sx={{
                      background: 'linear-gradient(135deg, #1F4E78 0%, #2E5C8A 100%)',
                      color: 'white',
                      fontWeight: 'bold',
                      width: '100%'
                    }}
                  >
                    📥 Download Roster (Excel)
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          )}
        </Grid>
      </Container>
    </div>
  );
}

export default App;
