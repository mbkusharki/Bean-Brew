import React from 'react';
import { motion } from 'framer-motion';
import './Process.css';

const Process = () => {
  const steps = [
    { num: '01', title: 'Origin Selection', desc: 'We travel to farms, taste the cherry, and select only exceptional lots from trusted growers.' },
    { num: '02', title: 'Small-Batch Roast', desc: 'Each bean is roasted to a precise profile in our in-house drum roaster — never more than 15kg at once.' },
    { num: '03', title: 'Expert Dialing', desc: 'Our baristas calibrate every shot, every morning. Temperature, pressure, and time — all dialed in.' },
    { num: '04', title: 'Your Perfect Cup', desc: 'From our hands to yours — crafted with care, respect for the bean, and a passion for the craft.' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="process" className="process-section section">
      <div className="process-header">
        <div className="section-tag">From Farm to Cup</div>
        <h2 className="section-title">
          The Journey Behind<br />
          <em>Every Sip</em>
        </h2>
      </div>

      <motion.div 
        className="steps-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="steps-line"></div>
        {steps.map((step, index) => (
          <motion.div key={step.num} className="step-card" variants={itemVariants}>
            <div className="step-num">{step.num}</div>
            <h4>{step.title}</h4>
            <p>{step.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Process;
