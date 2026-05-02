import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    text: "The flat white here changed my entire standard for coffee. I've tried shops across three continents and this is genuinely special.",
    author: "Adaeze Okonkwo",
    location: "Lagos, Nigeria",
    initials: "AO"
  },
  {
    id: 2,
    text: "The honey latte is unlike anything I've tasted. You can actually tell these people care about what they're making. Remarkable attention to detail.",
    author: "Tunde Malik",
    location: "Abuja, Nigeria",
    initials: "TM"
  },
  {
    id: 3,
    text: "The space, the music, the smell of fresh roast — Bean & Brew is my second office. I come in every single morning without question.",
    author: "Fatima Kabir",
    location: "Abuja, Nigeria",
    initials: "FK"
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section section">
      <div className="testimonials-header">
        <div className="section-tag">What People Say</div>
        <h2 className="section-title">
          Voices of our<br />
          <em>Community</em>
        </h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((t, i) => (
          <motion.div 
            key={t.id}
            className="testimonial-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
          >
            <div className="quote-mark">"</div>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="var(--gold-light)" color="var(--gold-light)" />
              ))}
            </div>
            <p>{t.text}</p>
            <div className="reviewer">
              <div className="avatar">{t.initials}</div>
              <div className="reviewer-info">
                <strong>{t.author}</strong>
                <span>{t.location}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
