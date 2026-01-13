import React from 'react';
import { Phone, UtensilsCrossed } from 'lucide-react';
import { pizzeriaConfig } from '../data/mock';

export const HeroSection = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <img 
          src={pizzeriaConfig.logo} 
          alt={pizzeriaConfig.nome} 
          className="hero-logo"
        />
        
        <h1 className="hero-title">
          {pizzeriaConfig.nome}
        </h1>
        
        <p className="hero-subtitle">
          {pizzeriaConfig.slogan}
        </p>
        
        <div className="hero-buttons">
          <a 
            href={`tel:${pizzeriaConfig.telefono}`}
            className="btn-pizzeria"
          >
            <Phone size={20} />
            Chiama ora
          </a>
          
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
