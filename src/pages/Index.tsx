
import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import StatsSection from '../components/StatsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import IndustriesSection from '../components/IndustriesSection';
import CTASection from '../components/CTASection';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import AboutSection from '../components/AboutSection';
import { useNavigate } from 'react-router-dom';

const Index: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const navigate = useNavigate();

  const renderContent = () => {
    if (activeTab === 'contact') {
      return <ContactForm />;
    }

    return (
      <>
        <HeroSection setActiveTab={setActiveTab} />
        <AboutSection onLearnMore={() => navigate('/about')} />
        <ServicesSection />
        <StatsSection />
        <TestimonialsSection />
        <IndustriesSection />
        <CTASection setActiveTab={setActiveTab} />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      {renderContent()}
      <Footer />
    </div>
  );
};

export default Index;
