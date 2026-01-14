import React from 'react';
import { MapPin, Clock, Navigation } from 'lucide-react';
import { usePizzeria } from '../context/PizzeriaContext';

export const InfoSection = () => {
  const { config, loading } = usePizzeria();

  if (loading) {
    return (
      <section id="info" className="info-section">
        <div className="info-container">
          <h2 className="section-title">Dove Siamo</h2>
          <div className="info-grid animate-pulse">
            <div className="info-card">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>
            <div className="info-card">
              <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="h-4 bg-gray-200 rounded w-full mb-2"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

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
              {config.indirizzo}<br />
              {config.cap} {config.citta}
            </p>
            {config.googleMapsUrl && (
              <a 
                href={config.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pizzeria"
                style={{ width: '100%' }}
              >
                <Navigation size={18} />
                Apri su Google Maps
              </a>
            )}
          </div>
          
          {/* Orari */}
          <div className="info-card">
            <h3 className="info-card-title">
              <Clock size={24} className="info-card-icon" />
              Orari di Apertura
            </h3>
            <ul className="orari-list">
              {config.orari && config.orari.map((item, index) => (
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
