import React from 'react';
import { pizzeriaConfig } from '../data/mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  // Trova orario tipico (primo giorno aperto)
  const orarioTipico = pizzeriaConfig.orari.find(o => o.orario !== 'Chiuso')?.orario || '';

  return (
    <footer className="footer">
      <div className="footer-content">
        <img 
          src={pizzeriaConfig.logo} 
          alt={pizzeriaConfig.nome} 
          className="footer-logo"
          style={{ margin: '0 auto 1rem auto', display: 'block' }}
        />
        
        <div className="footer-name">{pizzeriaConfig.nome}</div>
        <div className="footer-city">{pizzeriaConfig.citta}</div>
        <div className="footer-orari">{orarioTipico}</div>
        
        <div className="footer-links">
          <a href={pizzeriaConfig.linkPrivacy} className="footer-link">
            Privacy Policy
          </a>
          <a href={pizzeriaConfig.linkCookie} className="footer-link">
            Cookie Policy
          </a>
        </div>
        
        <div className="footer-copyright">
          © {currentYear} {pizzeriaConfig.nome}. Tutti i diritti riservati.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
