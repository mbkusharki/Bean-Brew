import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80; 
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="nav-container">
        <a href="#" className="logo">
          Bean <span>&amp;</span> Brew
        </a>

        <ul className="nav-links desktop-only">
          <li><a href="#story" onClick={(e) => scrollToSection(e, 'story')}>Our Story</a></li>
          <li><a href="#menu" onClick={(e) => scrollToSection(e, 'menu')}>Menu</a></li>
          <li><a href="#process" onClick={(e) => scrollToSection(e, 'process')}>Brew Guide</a></li>
          <li><a href="#locations" onClick={(e) => scrollToSection(e, 'locations')}>Locations</a></li>
        </ul>

        <div className="nav-actions desktop-only">
          <button className="btn-cta" onClick={(e) => scrollToSection(e, 'menu')}>Order Now</button>
        </div>

        <button 
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="mobile-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <a href="#story" onClick={(e) => scrollToSection(e, 'story')}>Our Story</a>
          <a href="#menu" onClick={(e) => scrollToSection(e, 'menu')}>Menu</a>
          <a href="#process" onClick={(e) => scrollToSection(e, 'process')}>Brew Guide</a>
          <a href="#locations" onClick={(e) => scrollToSection(e, 'locations')}>Locations</a>
          <button className="btn-cta" onClick={(e) => scrollToSection(e, 'menu')}>Order Now</button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
