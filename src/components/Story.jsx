import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Flame, Leaf, Sparkles } from 'lucide-react';
import './Story.css';

const Story = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="story" className="section story-section">
      <div className="story-container">
        <motion.div 
          className="story-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-tag">Our Philosophy</div>
          <h2 className="section-title">
            Coffee is a craft,<br />
            <em>not a commodity.</em>
          </h2>
          <p>We trace every bean to its origin. We build relationships with farmers who share our obsession. Each batch is small. Each roast is intentional. The result is a cup that carries the entire journey from farm to hand.</p>
          <p>At Bean & Brew, we believe the best coffee experience is one where you can taste the care — in the selection, the roast, the pull, and the pour.</p>
          <button className="btn-ghost" style={{ marginTop: '2rem' }}>Discover Our Story &rarr;</button>
        </motion.div>

        <motion.div 
          className="story-visual"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="beans-grid">
            <motion.div className="bean-card" variants={itemVariants}>
              <div className="bean-icon"><Coffee size={32} color="var(--gold)" /></div>
              <h4>Single Origin</h4>
              <p>Traceable beans from Ethiopia, Colombia, and Indonesia, each with a distinct terroir profile.</p>
            </motion.div>
            <motion.div className="bean-card" variants={itemVariants}>
              <div className="bean-icon"><Flame size={32} color="var(--gold)" /></div>
              <h4>Artisan Roasts</h4>
              <p>Small-batch roasting done in-house. Light, medium, and dark profiles crafted with precision.</p>
            </motion.div>
            <motion.div className="bean-card" variants={itemVariants}>
              <div className="bean-icon"><Leaf size={32} color="var(--gold)" /></div>
              <h4>Sustainably Sourced</h4>
              <p>Direct-trade partnerships that pay fair wages and protect growing ecosystems.</p>
            </motion.div>
            <motion.div className="bean-card" variants={itemVariants}>
              <div className="bean-icon"><Sparkles size={32} color="var(--gold)" /></div>
              <h4>Seasonal Menus</h4>
              <p>Our offerings rotate with the harvest calendar to deliver peak-flavour experiences year-round.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
