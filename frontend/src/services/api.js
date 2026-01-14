// API service per comunicare con il backend
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Configurazione Pizzeria
export const getConfig = async () => {
  try {
    const response = await axios.get(`${API}/config`);
    return response.data;
  } catch (error) {
    console.error('Errore nel recupero della configurazione:', error);
    throw error;
  }
};

export const updateConfig = async (configData) => {
  try {
    const response = await axios.put(`${API}/config`, configData);
    return response.data;
  } catch (error) {
    console.error('Errore nell\'aggiornamento della configurazione:', error);
    throw error;
  }
};

// Menu Pizze
export const getPizze = async () => {
  try {
    const response = await axios.get(`${API}/pizze`);
    return response.data;
  } catch (error) {
    console.error('Errore nel recupero delle pizze:', error);
    throw error;
  }
};

export const createPizza = async (pizzaData) => {
  try {
    const response = await axios.post(`${API}/pizze`, pizzaData);
    return response.data;
  } catch (error) {
    console.error('Errore nella creazione della pizza:', error);
    throw error;
  }
};

export const updatePizza = async (pizzaId, pizzaData) => {
  try {
    const response = await axios.put(`${API}/pizze/${pizzaId}`, pizzaData);
    return response.data;
  } catch (error) {
    console.error('Errore nell\'aggiornamento della pizza:', error);
    throw error;
  }
};

export const deletePizza = async (pizzaId) => {
  try {
    const response = await axios.delete(`${API}/pizze/${pizzaId}`);
    return response.data;
  } catch (error) {
    console.error('Errore nell\'eliminazione della pizza:', error);
    throw error;
  }
};

// Seed dati iniziali
export const seedData = async () => {
  try {
    const response = await axios.post(`${API}/seed`);
    return response.data;
  } catch (error) {
    console.error('Errore nel seed dei dati:', error);
    throw error;
  }
};
