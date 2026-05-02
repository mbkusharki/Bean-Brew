import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <>
      <section className="cta-banner">
        <div className="cta-content">
          <div className="section-tag" style={{ color: 'rgba(26,18,8,0.6)' }}>Stay Connected</div>
          <h2>Start Your Morning Right</h2>
          <p>Join the Bean & Brew community. Get early access to seasonal menus, brew guides, and member-only offers.</p>
          
          <div className="cta-input-row">
            <input 
              type="email" 
              placeholder="your@email.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
            />
            <button onClick={handleSubscribe}>
              {subscribed ? 'Subscribed!' : <>Subscribe <ArrowRight size={16} /></>}
            </button>
          </div>
          <AnimatePresence>
            {subscribed && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ color: 'var(--dark)', marginTop: '1rem', fontWeight: '500', fontSize: '0.9rem' }}
              >
                Thanks for joining the community!
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </section>

      <footer>
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <span className="logo">Bean <em>&amp;</em> Brew</span>
              <p>Artisan coffee roasters since 2019. Tracing every bean, crafting every cup with intention and care.</p>
            </div>
            
            <div className="footer-col">
              <h5>Explore</h5>
              <ul>
                <li><a href="#">Our Menu</a></li>
                <li><a href="#">Brew Guide</a></li>
                <li><a href="#">Subscriptions</a></li>
                <li><a href="#">Gift Cards</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h5>Company</h5>
              <ul>
                <li><a href="#">Our Story</a></li>
                <li><a href="#">Sustainability</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
              </ul>
            </div>
            
            <div className="footer-col">
              <h5>Visit Us</h5>
              <ul>
                <li><a href="#">Wuse II, Abuja</a></li>
                <li><a href="#">VI, Lagos</a></li>
                <li><a href="#">GRA, Port Harcourt</a></li>
                <li><a href="#">All Locations</a></li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Bean & Brew. All rights reserved.</p>
            <p>Made with ☕ in Nigeria</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
