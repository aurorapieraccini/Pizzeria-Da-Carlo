import React from 'react';
import { usePizzeria } from '../context/PizzeriaContext';

export const MenuSection = () => {
  const { pizzeClassiche, pizzeSpeciali, loading } = usePizzeria();

  const formatPrice = (price) => {
    return `\u20ac ${price.toFixed(2).replace('.', ',')}`;
  };

  if (loading) {
    return (
      <section id="menu" className="menu-section">
        <div className="menu-container">
          <h2 className="section-title">Il Nostro Menu</h2>
          <div className="animate-pulse">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="menu-item">
                <div className="menu-item-info">
                  <div className="h-5 bg-gray-200 rounded w-1/3 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
                <div className="h-5 bg-gray-200 rounded w-16"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="menu-section">
      <div className="menu-container">
        <h2 className="section-title">Il Nostro Menu</h2>
        
        {/* Pizze Classiche */}
        {pizzeClassiche.length > 0 && (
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
        )}
        
        {/* Pizze Speciali */}
        {pizzeSpeciali.length > 0 && (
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
        )}
      </div>
    </section>
  );
};

export default MenuSection;
