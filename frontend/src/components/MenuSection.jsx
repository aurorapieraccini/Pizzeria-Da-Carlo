import React from 'react';
import { menuPizze } from '../data/mock';

export const MenuSection = () => {
  // Raggruppa le pizze per categoria
  const pizzeClassiche = menuPizze.filter(p => p.categoria === 'classiche');
  const pizzeSpeciali = menuPizze.filter(p => p.categoria === 'speciali');

  const formatPrice = (price) => {
    return `€ ${price.toFixed(2).replace('.', ',')}`;
  };

  return (
    <section id="menu" className="menu-section">
      <div className="menu-container">
        <h2 className="section-title">Il Nostro Menu</h2>
        
        {/* Pizze Classiche */}
        <div className="menu-category">
          <h3 className="menu-category-title">Pizze Classiche</h3>
          {pizzeClassiche.map((pizza) => (
            <div key={pizza.id} className="menu-item">
              <div className="menu-item-info">
                <div className="menu-item-name">{pizza.nome}</div>
                <div className="menu-item-ingredients">{pizza.ingredienti}</div>
              </div>
              <div className="menu-item-price">{formatPrice(pizza.prezzo)}</div>
            </div>
          ))}
        </div>
        
        {/* Pizze Speciali */}
        <div className="menu-category">
          <h3 className="menu-category-title">Pizze Speciali</h3>
          {pizzeSpeciali.map((pizza) => (
            <div key={pizza.id} className="menu-item">
              <div className="menu-item-info">
                <div className="menu-item-name">{pizza.nome}</div>
                <div className="menu-item-ingredients">{pizza.ingredienti}</div>
              </div>
              <div className="menu-item-price">{formatPrice(pizza.prezzo)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
