import React from 'react';
import { usePizzeria } from '../context/PizzeriaContext';

export const Footer = () => {
  const { config, loading } = usePizzeria();
  const currentYear = new Date().getFullYear();
  
  // Trova orario tipico (primo giorno aperto)
  const orarioTipico = config.orari?.find(o => o.orario !== 'Chiuso')?.orario || '';

  if (loading) {
    return (
      <footer className="footer">
        <div className="footer-content animate-pulse">
          <div className="w-16 h-16 bg-gray-600 rounded mx-auto mb-4"></div>
          <div className="h-6 bg-gray-600 rounded w-1/3 mx-auto mb-2"></div>
          <div className="h-4 bg-gray-600 rounded w-1/4 mx-auto"></div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="footer-content">
        {config.logo && (
          <img 
            src={config.logo} 
            alt={config.nome} 
            className="footer-logo"
            style={{ margin: '0 auto 1rem auto', display: 'block' }}
          />
        )}
        
        <div className="footer-name">{config.nome}</div>
        <div className="footer-city">{config.citta}</div>
        {orarioTipico && <div className="footer-orari">{orarioTipico}</div>}
        
        <div className="footer-links">
          <a href={config.linkPrivacy} className="footer-link">
            Privacy Policy
          </a>
          <a href={config.linkCookie} className="footer-link">
            Cookie Policy
          </a>
        </div>
        
        <div className="footer-copyright">
          \u00a9 {currentYear} {config.nome}. Tutti i diritti riservati.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
