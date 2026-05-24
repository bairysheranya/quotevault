// services/api.js — Centralised Axios instance + all API calls
import axios from "axios";

// Base URL: empty string uses Vite's proxy in dev; set VITE_API_BASE_URL for prod
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 10000, // 10 second timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// ── Request interceptor ───────────────────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    // Could add auth token here in the future
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ──────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalise error messages for the UI
    const message =
      error.response?.data?.error ||
      error.message ||
      "Something went wrong. Please try again.";
    error.displayMessage = message;
    return Promise.reject(error);
  }
);

// ── API Functions ─────────────────────────────────────────────────────────────

/** Fetch a random quote from the backend (which calls external API + saves to DB) */
export const fetchRandomQuote = async () => {
  const { data } = await api.get("/quote/random");
  return data; // { success, data: quote, isDuplicate, message }
};

/** Get all saved quotes from MongoDB, with optional search */
export const getQuoteHistory = async (search = "", page = 1) => {
  const params = { page, limit: 50 };
  if (search.trim()) params.search = search.trim();
  const { data } = await api.get("/quotes", { params });
  return data; // { success, data: quotes[], pagination }
};

/** Delete a quote by its MongoDB _id */
export const deleteQuote = async (id) => {
  const { data } = await api.delete(`/quotes/${id}`);
  return data;
};

/** Delete all quotes (clear history) */
export const clearHistory = async () => {
  const { data } = await api.delete("/quotes");
  return data;
};

/** Get collection stats */
export const getStats = async () => {
  const { data } = await api.get("/quotes/stats");
  return data;
};

export default api;
