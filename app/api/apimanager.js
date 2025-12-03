// src/api/ApiManager.js
import Cookies from "js-cookie";

const BASE_URL = "https://api.xn--94b2eiu9e.xn--54b7fta0cc/api"; 


const getHeaders = (isJson = true) => {
  const token = Cookies.get("token");

  const headers = {};
  if (isJson) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Bearer ${token}`;

  return headers;
};


const clearAllCookies = () => {
  const cookies = Cookies.get();
  Object.keys(cookies).forEach((name) => Cookies.remove(name));
};

/** -----------------------------
 * Handle Fetch Response
 * ----------------------------- */
const handleResponse = async (res) => {
  let data;

  try {
    data = await res.json();
  } catch {
    data = null; 
  }

  // Handle auth errors
  if (!res.ok) {
    if (res.status === 403) {
      clearAllCookies();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      return;
    }else if (res.status === 401) {
  clearAllCookies();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }}
      return;
    const errorMsg =
      (data && (data.error || data.message)) || `Error: ${res.status}`;
    throw new Error(errorMsg);
  }

  return data;
};

/** -----------------------------
 * API Manager (GET, POST, PUT, DELETE)
 * ----------------------------- */
const ApiManager = {
  get: async (endpoint) => {
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "GET",
        headers: getHeaders(),
      });
      return await handleResponse(res);
    } catch (err) {
      console.error("GET Error:", err.message);
      throw err;
    }
  },

  post: async (endpoint, body, isFormData = false) => {
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: isFormData ? getHeaders(false) : getHeaders(),
        body: isFormData ? body : JSON.stringify(body),
      });
      return await handleResponse(res);
    } catch (err) {
      console.error("POST Error:", err.message);
      throw err;
    }
  },

  put: async (endpoint, body, isFormData = false) => {
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "PUT",
        headers: isFormData ? getHeaders(false) : getHeaders(),
        body: isFormData ? body : JSON.stringify(body),
      });
      return await handleResponse(res);
    } catch (err) {
      console.error("PUT Error:", err.message);
      throw err;
    }
  },

  delete: async (endpoint) => {
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      return await handleResponse(res);
    } catch (err) {
      console.error("DELETE Error:", err.message);
      throw err;
    }
  },
};

export default ApiManager;
