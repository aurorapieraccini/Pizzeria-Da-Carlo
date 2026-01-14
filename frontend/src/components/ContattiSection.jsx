import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { usePizzeria } from '../context/PizzeriaContext';

export const ContattiSection = () => {
  const { config, loading } = usePizzeria();
  
  const whatsappUrl = config.whatsapp 
    ? `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}` 
    : '';

  if (loading) {
    return (
      <section id="contatti" className="contatti-section">
        <div className="contatti-container">
          <h2 className="section-title">Contattaci</h2>
          <div className="animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-2/3 mx-auto mb-8"></div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="h-14 bg-gray-200 rounded-full w-48 mx-auto"></div>
              <div className="h-14 bg-gray-200 rounded-full w-48 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contatti" className="contatti-section">
      <div className="contatti-container">
        <h2 className="section-title">Contattaci</h2>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1rem' }}>
          Prenota il tuo tavolo o ordina la tua pizza preferita
        </p>
        
        <div className="contatti-buttons">
          {config.telefono && (
            <a 
              href={`tel:${config.telefono}`}
              className="btn-pizzeria"
            >
              <Phone size={20} />
              {config.telefono}
            </a>
          )}
          
          {config.whatsapp && (
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pizzeria btn-whatsapp"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContattiSection;
