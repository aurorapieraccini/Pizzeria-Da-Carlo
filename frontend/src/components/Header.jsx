import React from 'react';
import { Phone } from 'lucide-react';
import { usePizzeria } from '../context/PizzeriaContext';

export const Header = () => {
  const { config, loading } = usePizzeria();

  if (loading) return null;

  return (
    <header className="header">
      <div className="header-content">
        <a href="#hero" className="flex items-center gap-3">
          {config.logo && (
            <img 
              src={config.logo} 
              alt={config.nome} 
              className="header-logo"
            />
          )}
        </a>
        
        {config.telefono && (
          <a 
            href={`tel:${config.telefono}`}
            className="btn-pizzeria"
            style={{ minWidth: 'auto', padding: '0.75rem 1.25rem', minHeight: '44px' }}
          >
            <Phone size={18} />
            <span className="hidden sm:inline">Chiama</span>
          </a>
        )}
      </div>
    </header>
  );
};

export default Header;
