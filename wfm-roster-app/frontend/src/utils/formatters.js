// Format date to readable format
export const formatDate = (dateString) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch (error) {
    return dateString;
  }
};

// Format time to readable format
export const formatTime = (timeString) => {
  try {
    const [hours, minutes] = timeString.split(':');
    return `${hours}:${minutes}`;
  } catch (error) {
    return timeString;
  }
};

// Format number with commas
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// Validate CSV headers
export const validateHeaders = (data, requiredHeaders) => {
  if (!data || data.length === 0) {
    return { valid: false, message: 'No data provided' };
  }

  const firstRow = data[0];
  const headers = Object.keys(firstRow);

  for (const required of requiredHeaders) {
    if (!headers.includes(required)) {
      return {
        valid: false,
        message: `Missing required column: ${required}`,
      };
    }
  }

  return { valid: true, message: 'Valid data format' };
};

// Parse CSV data
export const parseCSVData = (csvText) => {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',').map((h) => h.trim());
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim());
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    data.push(row);
  }

  return data;
};

// Calculate statistics
export const calculateStats = (data) => {
  if (!data || data.length === 0) {
    return { totalRows: 0, avgDemand: 0, maxDemand: 0, minDemand: 0 };
  }

  const demands = data
    .map((row) => parseInt(row.Demand) || 0)
    .filter((d) => d > 0);

  return {
    totalRows: data.length,
    avgDemand: (demands.reduce((a, b) => a + b, 0) / demands.length).toFixed(2),
    maxDemand: Math.max(...demands),
    minDemand: Math.min(...demands),
  };
};

export default {
  formatDate,
  formatTime,
  formatNumber,
  validateHeaders,
  parseCSVData,
  calculateStats,
};
