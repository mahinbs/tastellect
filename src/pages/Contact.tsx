
import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const Contact: React.FC = () => {
  const [activeTab, setActiveTab] = useState('contact');

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Contact;
