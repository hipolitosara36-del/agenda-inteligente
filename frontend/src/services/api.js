// Funciones para comunicarse con el backend (opcional si usas Firebase directo)
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// ===== TAREAS =====
export const obtenerTareasAPI = async () => {
  const response = await axios.get(`${API_URL}/tareas`);
  return response.data;
};

export const crearTareaAPI = async (tarea) => {
  const response = await axios.post(`${API_URL}/tareas`, tarea);
  return response.data;
};

export const actualizarTareaAPI = async (id, datos) => {
  const response = await axios.put(`${API_URL}/tareas/${id}`, datos);
  return response.data;
};

export const eliminarTareaAPI = async (id) => {
  const response = await axios.delete(`${API_URL}/tareas/${id}`);
  return response.data;
};

// ===== RECORDATORIOS =====
export const obtenerRecordatoriosAPI = async () => {
  const response = await axios.get(`${API_URL}/recordatorios`);
  return response.data;
};

export const crearRecordatorioAPI = async (recordatorio) => {
  const response = await axios.post(`${API_URL}/recordatorios`, recordatorio);
  return response.data;
};

export const actualizarRecordatorioAPI = async (id, datos) => {
  const response = await axios.put(`${API_URL}/recordatorios/${id}`, datos);
  return response.data;
};

export const eliminarRecordatorioAPI = async (id) => {
  const response = await axios.delete(`${API_URL}/recordatorios/${id}`);
  return response.data;
};

// ===== NOTAS =====
export const obtenerNotasAPI = async () => {
  const response = await axios.get(`${API_URL}/notas`);
  return response.data;
};

export const crearNotaAPI = async (nota) => {
  const response = await axios.post(`${API_URL}/notas`, nota);
  return response.data;
};

export const actualizarNotaAPI = async (id, datos) => {
  const response = await axios.put(`${API_URL}/notas/${id}`, datos);
  return response.data;
};

export const eliminarNotaAPI = async (id) => {
  const response = await axios.delete(`${API_URL}/notas/${id}`);
  return response.data;
};

// ===== EVENTOS =====
export const obtenerEventosAPI = async () => {
  const response = await axios.get(`${API_URL}/eventos`);
  return response.data;
};

export const crearEventoAPI = async (evento) => {
  const response = await axios.post(`${API_URL}/eventos`, evento);
  return response.data;
};

export const actualizarEventoAPI = async (id, datos) => {
  const response = await axios.put(`${API_URL}/eventos/${id}`, datos);
  return response.data;
};

export const eliminarEventoAPI = async (id) => {
  const response = await axios.delete(`${API_URL}/eventos/${id}`);
  return response.data;
};