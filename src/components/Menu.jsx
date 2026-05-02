import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import './Menu.css';

const menuData = {
  espresso: [
    { id: 'e1', name: 'Signature Flat White', desc: 'Double ristretto, velvety microfoam, our house blend — the one that started it all.', price: '₦1,800', badge: 'Popular', icon: '☕' },
    { id: 'e2', name: 'Rose Cortado', desc: 'Ethiopian Yirgacheffe, equal parts espresso and warm milk, subtle floral notes.', price: '₦2,100', icon: '🌸' },
    { id: 'e3', name: 'Honey Latte', desc: 'Raw local honey, oat milk, and our medium roast. Sweet, warm, unforgettable.', price: '₦2,400', badge: 'New', icon: '🍯' },
  ],
  cold: [
    { id: 'c1', name: '24hr Cold Brew', desc: 'Steeped 24 hours, served over ice. Smooth, low-acid, deeply chocolatey.', price: '₦2,200', badge: 'Signature', icon: '🧊' },
    { id: 'c2', name: 'Vanilla Nitro Float', desc: 'Nitrogen-infused cold brew, velvety cascading foam, with a vanilla cream top.', price: '₦2,600', icon: '🥛' },
    { id: 'c3', name: 'Citrus Cold Brew', desc: 'Cold brew shaken with fresh orange zest and a touch of agave. Refreshing.', price: '₦2,300', badge: 'New', icon: '🍊' },
  ],
  food: [
    { id: 'f1', name: 'Almond Croissant', desc: 'Buttery layers, almond frangipane, a dusting of icing sugar. Baked fresh daily.', price: '₦1,500', badge: 'Best Seller', icon: '🥐' },
    { id: 'f2', name: 'Avocado Toast', desc: 'Sourdough, smashed avo, chilli flakes, poached egg, and a drizzle of olive oil.', price: '₦2,800', icon: '🥙' },
    { id: 'f3', name: 'Coffee Cheesecake', desc: 'Espresso-infused cream cheese filling on a dark chocolate cookie crust.', price: '₦2,200', badge: 'New', icon: '🍰' },
  ]
};

const Menu = () => {
  const [activeTab, setActiveTab] = useState('espresso');
  const [toastMessage, setToastMessage] = useState('');

  const handleAdd = (itemName) => {
    setToastMessage(`Added ${itemName} to your order!`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <section id="menu" className="menu-section">
      <div className="section">
        <div className="menu-header">
          <div className="section-tag">What We Serve</div>
          <h2 className="section-title">
            Crafted with passion,<br />
            <em>served with pride.</em>
          </h2>
          
          <div className="menu-tabs">
            {['espresso', 'cold', 'food'].map(tab => (
              <button 
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === 'cold' ? 'Cold Brew' : tab}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="menu-grid">
          <AnimatePresence mode='popLayout'>
            {menuData[activeTab].map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="menu-card"
              >
                <div className="menu-card-img">
                  <span>{item.icon}</span>
                  {item.badge && <span className="menu-badge">{item.badge}</span>}
                </div>
                <div className="menu-card-body">
                  <div className="menu-item-name">{item.name}</div>
                  <div className="menu-item-desc">{item.desc}</div>
                  <div className="menu-item-footer">
                    <span className="price">{item.price}</span>
                    <button className="add-btn" onClick={() => handleAdd(item.name)}>
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {toastMessage && (
            <motion.div 
              initial={{ opacity: 0, y: 50, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 50, x: '-50%' }}
              style={{
                position: 'fixed',
                bottom: '30px',
                left: '50%',
                background: 'var(--gold)',
                color: 'var(--dark)',
                padding: '12px 24px',
                borderRadius: '4px',
                fontWeight: '600',
                zIndex: 1000,
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
              }}
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Menu;
