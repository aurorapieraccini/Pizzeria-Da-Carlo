import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { pizzeriaConfig } from '../data/mock';

export const ContattiSection = () => {
  const whatsappUrl = `https://wa.me/${pizzeriaConfig.whatsapp.replace(/[^0-9]/g, '')}`;

  return (
    <section id="contatti" className="contatti-section">
      <div className="contatti-container">
        <h2 className="section-title">Contattaci</h2>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1rem' }}>
          Prenota il tuo tavolo o ordina la tua pizza preferita
        </p>
        
        <div className="contatti-buttons">
          <a 
            href={`tel:${pizzeriaConfig.telefono}`}
            className="btn-pizzeria"
          >
            <Phone size={20} />
            {pizzeriaConfig.telefono}
          </a>
          
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pizzeria btn-whatsapp"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContattiSection;
