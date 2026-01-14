import React from 'react';
import { Phone, UtensilsCrossed } from 'lucide-react';
import { usePizzeria } from '../context/PizzeriaContext';

export const HeroSection = () => {
  const { config, loading } = usePizzeria();

  if (loading) {
    return (
      <section id="hero" className="hero-section">
        <div className="hero-content">
          <div className="animate-pulse">
            <div className="w-48 h-48 bg-gray-200 rounded-lg mx-auto mb-8"></div>
            <div className="h-12 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-8"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        {config.logo && (
          <img 
            src={config.logo} 
            alt={config.nome} 
            className="hero-logo"
          />
        )}
        
        <h1 className="hero-title">
          {config.nome}
        </h1>
        
        <p className="hero-subtitle">
          {config.slogan}
        </p>
        
        <div className="hero-buttons">
          {config.telefono && (
            <a 
              href={`tel:${config.telefono}`}
              className="btn-pizzeria"
            >
              <Phone size={20} />
              Chiama ora
            </a>
          )}
          
          <a 
            href="#menu"
            className="btn-pizzeria-outline"
          >
            <UtensilsCrossed size={20} />
            Menu
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
