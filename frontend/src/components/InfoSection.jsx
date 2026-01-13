import React from 'react';
import { MapPin, Clock, Navigation } from 'lucide-react';
import { pizzeriaConfig } from '../data/mock';

export const InfoSection = () => {
  return (
    <section id="info" className="info-section">
      <div className="info-container">
        <h2 className="section-title">Dove Siamo</h2>
        
        <div className="info-grid">
          {/* Indirizzo */}
          <div className="info-card">
            <h3 className="info-card-title">
              <MapPin size={24} className="info-card-icon" />
              Indirizzo
            </h3>
            <p className="info-address">
              {pizzeriaConfig.indirizzo}<br />
              {pizzeriaConfig.cap} {pizzeriaConfig.citta}
            </p>
            <a 
              href={pizzeriaConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pizzeria"
              style={{ width: '100%' }}
            >
              <Navigation size={18} />
              Apri su Google Maps
            </a>
          </div>
          
          {/* Orari */}
          <div className="info-card">
            <h3 className="info-card-title">
              <Clock size={24} className="info-card-icon" />
              Orari di Apertura
            </h3>
            <ul className="orari-list">
              {pizzeriaConfig.orari.map((item, index) => (
                <li key={index} className="orari-item">
                  <span className="orari-giorno">{item.giorno}</span>
                  <span className={item.orario === 'Chiuso' ? 'orari-chiuso' : 'orari-orario'}>
                    {item.orario}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
