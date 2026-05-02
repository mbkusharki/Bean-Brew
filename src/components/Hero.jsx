import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-bg"></div>
      
      <div className="hero-container">
        <div className="hero-content">
          <motion.div 
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Est. 2019 — Abuja, Nigeria
          </motion.div>
          
          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Where Every<br />Cup Tells<br /><em>A Story.</em>
          </motion.h1>
          
          <motion.p 
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Single-origin beans. Artisan roasts. Brewed with patience and purpose — every morning, for every soul who seeks it.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <button className="btn-primary" onClick={() => scrollToSection('menu')}>Explore the Menu</button>
            <button className="btn-ghost" onClick={() => scrollToSection('story')}>Our Brew Story</button>
          </motion.div>
        </div>

        <motion.div 
          className="hero-visual desktop-only"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
        >
          <svg className="cup-svg" width="380" height="480" viewBox="0 0 380 480" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path className="steam-1" d="M140 120 Q145 100 140 80 Q135 60 140 40" stroke="#C8922A" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0"/>
            <path className="steam-2" d="M170 110 Q178 88 172 66 Q166 44 172 22" stroke="#C8922A" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0"/>
            <path className="steam-3" d="M200 115 Q207 93 202 71 Q197 49 202 27" stroke="#C8922A" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0"/>
            
            <ellipse cx="185" cy="390" rx="130" ry="18" fill="#2C1A0E"/>
            <ellipse cx="185" cy="385" rx="120" ry="14" fill="#3D2B1F"/>
            
            <path d="M95 210 L115 370 Q118 385 135 387 L235 387 Q252 385 255 370 L275 210 Z" fill="#2C1A0E"/>
            <path d="M98 215 L117 368 Q120 382 136 384 L234 384 Q250 382 253 368 L272 215 Z" fill="#3D2B1F"/>
            
            <ellipse cx="185" cy="210" rx="90" ry="18" fill="#1A0E06"/>
            <ellipse cx="185" cy="210" rx="86" ry="16" fill="#2C1A0E"/>
            
            <path d="M185 198 Q200 210 185 222 Q170 210 185 198Z" fill="#C8922A" opacity="0.6"/>
            <line x1="185" y1="198" x2="185" y2="222" stroke="#C8922A" strokeWidth="1" opacity="0.5"/>
            
            <ellipse cx="185" cy="210" rx="90" ry="18" fill="none" stroke="#D4A96A" strokeWidth="3" opacity="0.5"/>
            <ellipse cx="185" cy="210" rx="90" ry="18" fill="none" stroke="#C8922A" strokeWidth="1.5" opacity="0.8"/>
            
            <path d="M275 245 Q325 245 325 285 Q325 325 275 325" fill="none" stroke="#3D2B1F" strokeWidth="18" strokeLinecap="round"/>
            <path d="M275 245 Q318 248 318 285 Q318 322 275 325" fill="none" stroke="#C8922A" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
            
            <path d="M108 235 Q112 265 115 295" stroke="#C8922A" strokeWidth="1" strokeLinecap="round" opacity="0.25"/>
            
            <text x="155" y="315" fontFamily="Playfair Display, serif" fontSize="14" fill="#C8922A" opacity="0.7" fontStyle="italic">Bean &amp; Brew</text>
            
            <line x1="70" y1="370" x2="130" y2="400" stroke="#8B7355" strokeWidth="2.5" strokeLinecap="round"/>
            <ellipse cx="66" cy="367" rx="10" ry="7" fill="#8B7355" transform="rotate(-30 66 367)"/>
            
            <ellipse cx="280" cy="420" rx="9" ry="6" fill="#3D2B1F" transform="rotate(-20 280 420)"/>
            <ellipse cx="300" cy="408" rx="8" ry="5" fill="#3D2B1F" transform="rotate(15 300 408)"/>
            <ellipse cx="85" cy="415" rx="8" ry="5" fill="#3D2B1F" transform="rotate(-10 85 415)"/>
          </svg>
        </motion.div>
      </div>

      <div className="stats-strip">
        <div className="stat">
          <div className="stat-num">12+</div>
          <div className="stat-label">Origin Countries</div>
        </div>
        <div className="stat">
          <div className="stat-num">40k</div>
          <div className="stat-label">Daily Cups Served</div>
        </div>
        <div className="stat">
          <div className="stat-num">98%</div>
          <div className="stat-label">Guest Satisfaction</div>
        </div>
        <div className="stat">
          <div className="stat-num">6</div>
          <div className="stat-label">Locations & Growing</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
