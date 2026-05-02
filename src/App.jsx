import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="texture-overlay"></div>
      <Navbar />
      <Hero />
      <Story />
      <Menu />
      <Process />
      <Testimonials />
      <Footer />
    </>
  );
}

export default App;
