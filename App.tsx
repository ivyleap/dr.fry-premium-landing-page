
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Challenges from './components/Challenges';
import Features from './components/Features';
import Technology from './components/Technology';
import CaseStudies from './components/CaseStudies';
import Comparison from './components/Comparison';
import SupportSection from './components/SupportSection';
import Contact from './components/Contact';
import DrFlyChat from './components/DrFlyChat';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <Hero />
        <Challenges />
        <Features />
        <Technology />
        <CaseStudies />
        <Comparison />
        <SupportSection />
        <Contact />
      </main>

      <Footer />
      
      {/* Floating AI Assistant */}
      <DrFlyChat />
    </div>
  );
};

export default App;
