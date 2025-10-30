import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// File upload service
export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  try {
    const response = await apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Roster generation service
export const generateRoster = async (demandData, agentCount, shiftLength, breakDuration) => {
  try {
    const response = await apiClient.post('/generate-roster', {
      demand_data: demandData,
      agent_count: agentCount,
      shift_length: shiftLength,
      break_duration: breakDuration,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// File download service
export const downloadRoster = async (fileName) => {
  try {
    const response = await apiClient.get(`/download/${fileName}`, {
      responseType: 'blob',
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default apiClient;
