import axios from "axios";

// Create an Axios instance
const api = axios.create({
  baseURL: "http://localhost", // Change if your backend URL is different
  timeout: 5000, // 5 seconds timeout
});

export default api;
