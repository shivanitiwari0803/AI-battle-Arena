const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000' 
  : (import.meta.env.VITE_API_URL || 'http://localhost:3000');

export default API_URL;

