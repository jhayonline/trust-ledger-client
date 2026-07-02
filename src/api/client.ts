import axios from "axios";

// Get base URL from localStorage or env
const getApiBaseUrl = () => {
  return (
    localStorage.getItem("api_base_url") ||
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5150/api"
  );
};

// Create axios instance
export const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

// Auth token management
let authToken: string | null = localStorage.getItem("auth_token");

export const setAuthToken = (token: string | null) => {
  authToken = token;
  if (token) {
    localStorage.setItem("auth_token", token);
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    localStorage.removeItem("auth_token");
    delete apiClient.defaults.headers.common["Authorization"];
  }
};

// Request interceptor - add auth token to every request
apiClient.interceptors.request.use(
  (config) => {
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor - handle 401 errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      setAuthToken(null);
      // Optionally redirect to login
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

// Update base URL when settings change
export const updateApiBaseUrl = (url: string) => {
  apiClient.defaults.baseURL = url;
};
