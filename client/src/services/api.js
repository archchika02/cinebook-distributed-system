import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost", // fallback to localhost
  timeout: 5000, // 5 seconds timeout
});

export default api;
/ 5 seconds timeout
});

export default api;

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE
});

export default api;
dev
