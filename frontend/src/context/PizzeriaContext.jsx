import React, { createContext, useContext, useState, useEffect } from 'react';
import { getConfig, getPizze, seedData } from '../services/api';

// Valori default per fallback
const defaultConfig = {
  nome: "Pizzeria Da Carlo",
  slogan: "Pizza artigianale dal forno a legna",
  logo: "",
  telefono: "",
  whatsapp: "",
  email: "",
  indirizzo: "",
  citta: "",
  cap: "",
  googleMapsUrl: "",
  orari: [],
  linkPrivacy: "/privacy",
  linkCookie: "/cookie"
};

const PizzeriaContext = createContext();

export const usePizzeria = () => {
  const context = useContext(PizzeriaContext);
  if (!context) {
    throw new Error('usePizzeria deve essere usato dentro PizzeriaProvider');
  }
  return context;
};

export const PizzeriaProvider = ({ children }) => {
  const [config, setConfig] = useState(defaultConfig);
  const [pizze, setPizze] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Prima prova a fare il seed (se il db è vuoto)
        try {
          await seedData();
        } catch (e) {
          // Ignora errori di seed (potrebbe già esistere)
        }
        
        // Carica configurazione e pizze in parallelo
        const [configData, pizzeData] = await Promise.all([
          getConfig(),
          getPizze()
        ]);
        
        setConfig(configData);
        setPizze(pizzeData);
      } catch (err) {
        console.error('Errore nel caricamento dei dati:', err);
        setError('Impossibile caricare i dati');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Raggruppa pizze per categoria
  const pizzeClassiche = pizze.filter(p => p.categoria === 'classiche');
  const pizzeSpeciali = pizze.filter(p => p.categoria === 'speciali');

  const value = {
    config,
    pizze,
    pizzeClassiche,
    pizzeSpeciali,
    loading,
    error,
    setConfig,
    setPizze
  };

  return (
    <PizzeriaContext.Provider value={value}>
      {children}
    </PizzeriaContext.Provider>
  );
};

export default PizzeriaContext;
