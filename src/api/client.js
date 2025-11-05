import axios from "axios";

// Ajusta si lo necesitas:
export const backendUrl = "http://127.0.0.1:8000";
export const apiUrl = `${backendUrl}/api`;

const http = axios.create({
  baseURL: apiUrl,
  withCredentials: false,
});

export default http;

// Helpers básicos
export const apiGet = (url, config) => http.get(url, config);
export const apiPost = (url, data, config) => http.post(url, data, config);
export const apiPut = (url, data, config) => http.put(url, data, config);
export const apiDelete = (url, config) => http.delete(url, config);

// Descargar binarios (blob)
export const apiGetBlob = (url, config = {}) =>
  http.get(url, { responseType: "blob", ...config });

// Subir FormData (multipart)
export const apiPostForm = (url, formData, config = {}) =>
  http.post(url, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    ...config,
  });
