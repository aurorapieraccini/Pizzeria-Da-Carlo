import React from 'react';
import { Phone } from 'lucide-react';
import { pizzeriaConfig } from '../data/mock';

export const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <a href="#hero" className="flex items-center gap-3">
          <img 
            src={pizzeriaConfig.logo} 
            alt={pizzeriaConfig.nome} 
            className="header-logo"
          />
        </a>
        
        <a 
          href={`tel:${pizzeriaConfig.telefono}`}
          className="btn-pizzeria"
          style={{ minWidth: 'auto', padding: '0.75rem 1.25rem', minHeight: '44px' }}
        >
          <Phone size={18} />
          <span className="hidden sm:inline">Chiama</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
