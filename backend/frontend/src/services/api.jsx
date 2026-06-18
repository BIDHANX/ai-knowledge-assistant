import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Automatically attach JWT token to every request
API.interceptors.request.use(

  (config) => {

    const token = localStorage.getItem("token");

    if (token) {

      config.headers.Authorization = `Bearer ${token}`;

    }

    return config;

  },

  (error) => {

    return Promise.reject(error);

  }

);
export default API;

// Register
export const registerUser = (userData) =>
  API.post("/auth/register", userData);

// Login
export const loginUser = (userData) =>
  API.post("/auth/login", userData);

// Upload Document
// Upload Document
export const uploadDocument = (formData) =>
  API.post("/documents/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

// Get Documents
export const getDocuments = () =>
  API.get("/documents");

// Delete Document
export const deleteDocument = (id) =>
  API.delete(`/documents/${id}`);

// Chat
export const chatWithAI = (question) =>
  API.post("/chat", {
    question,
  });