import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api", headers: { "Content-Type": "application/json" }, timeout: 30000 });
api.interceptors.request.use((config) => { const token = localStorage.getItem("actionflow_token"); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
api.interceptors.response.use((response) => response, (error) => { if (error.response?.status === 401 && !["/auth/login", "/auth/register"].some((path) => error.config?.url?.includes(path))) { localStorage.removeItem("actionflow_token"); if (window.location.pathname !== "/login") window.location.assign("/login"); } return Promise.reject(error); });
export default api;
