import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleHomeClick = () => {
    setActiveTab('home');
    navigate('/');
  };

  const handleAboutClick = () => {
    setActiveTab('about');
    navigate('/about');
  };

  const handleContactClick = () => {
    setActiveTab('contact');
    navigate('/contact');
  };

  const handleServicesClick = () => {
    setActiveTab('services');
    navigate('/services');
  };

  const handleIndustriesClick = () => {
    setActiveTab('industries');
    navigate('/industries');
  };

  const handleInsightsClick = () => {
    setActiveTab('insights');
    navigate('/insights');
  };

  const handleBookConsultationClick = () => {
    setActiveTab('book-consultation');
    navigate('/book-consultation');
  };

  return (
    <nav className="fixed w-full bg-[#1A1A1A] z-50 border-b border-[#333333]">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={handleHomeClick}
              className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition duration-300"
            >
              <img
                src="/lovable-uploads/dea752a4-ec26-41b3-953e-4e814fbffa8a.png"
                alt="Tastellect Logo"
                className="h-12 w-12 object-contain"
              />
              <span className="text-3xl font-serif font-bold text-[#E8C5B0] hover:text-white transition duration-300">
                Tastellect
              </span>
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-10">
            <button
              onClick={handleHomeClick}
              className={`${activeTab === 'home' ? 'text-white' : 'text-[#E8C5B0]'} hover:text-white px-3 py-2 text-sm uppercase tracking-wider font-medium cursor-pointer whitespace-nowrap transition duration-300`}
            >
              Home
            </button>
            <button
              onClick={handleAboutClick}
              className={`${activeTab === 'about' ? 'text-white border-b-2 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white px-3 py-2 text-sm uppercase tracking-wider font-medium cursor-pointer whitespace-nowrap transition duration-300`}
            >
              About Us
            </button>
            <button
              onClick={handleServicesClick}
              className={`${activeTab === 'services' ? 'text-white border-b-2 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white px-3 py-2 text-sm uppercase tracking-wider font-medium cursor-pointer whitespace-nowrap transition duration-300`}
            >
              Services
            </button>
            <button
              onClick={handleIndustriesClick}
              className={`${activeTab === 'industries' ? 'text-white border-b-2 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white px-3 py-2 text-sm uppercase tracking-wider font-medium cursor-pointer whitespace-nowrap transition duration-300`}
            >
              Industries
            </button>
            <button
              onClick={handleInsightsClick}
              className={`${activeTab === 'insights' ? 'text-white border-b-2 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white px-3 py-2 text-sm uppercase tracking-wider font-medium cursor-pointer whitespace-nowrap transition duration-300`}
            >
              Insights
            </button>
            <button
              onClick={handleContactClick}
              className={`${activeTab === 'contact' ? 'text-white border-b-2 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white px-3 py-2 text-sm uppercase tracking-wider font-medium cursor-pointer whitespace-nowrap transition duration-300`}
            >
              Contact Us
            </button>
            <button
              onClick={handleBookConsultationClick}
              className={`${activeTab === 'book-consultation' ? 'bg-white text-[#1A1A1A]' : 'bg-[#E8C5B0] text-[#1A1A1A]'} px-6 py-3 text-sm uppercase tracking-wider font-bold hover:bg-white transition duration-300 rounded-md cursor-pointer whitespace-nowrap`}
            >
              Book a Consultation
            </button>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#E8C5B0] hover:text-white focus:outline-none cursor-pointer"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#1A1A1A] shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button
              onClick={() => {
                handleHomeClick();
                setIsMenuOpen(false);
              }}
              className={`${activeTab === 'home' ? 'text-white' : 'text-[#E8C5B0]'} hover:text-white block px-3 py-2 text-base font-medium cursor-pointer w-full text-left`}
            >
              Home
            </button>
            <button
              onClick={() => {
                handleAboutClick();
                setIsMenuOpen(false);
              }}
              className={`${activeTab === 'about' ? 'text-white border-l-4 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white block px-3 py-2 text-base font-medium cursor-pointer w-full text-left`}
            >
              About Us
            </button>
            <button
              onClick={() => {
                handleServicesClick();
                setIsMenuOpen(false);
              }}
              className={`${activeTab === 'services' ? 'text-white border-l-4 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white block px-3 py-2 text-base font-medium cursor-pointer w-full text-left`}
            >
              Services
            </button>
            <button
              onClick={() => {
                handleIndustriesClick();
                setIsMenuOpen(false);
              }}
              className={`${activeTab === 'industries' ? 'text-white border-l-4 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white block px-3 py-2 text-base font-medium cursor-pointer w-full text-left`}
            >
              Industries
            </button>
            <button
              onClick={() => {
                handleInsightsClick();
                setIsMenuOpen(false);
              }}
              className={`${activeTab === 'insights' ? 'text-white border-l-4 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white block px-3 py-2 text-base font-medium cursor-pointer w-full text-left`}
            >
              Insights
            </button>
            <button
              onClick={() => {
                handleContactClick();
                setIsMenuOpen(false);
              }}
              className={`${activeTab === 'contact' ? 'text-white border-l-4 border-[#E8C5B0]' : 'text-[#E8C5B0]'} hover:text-white block px-3 py-2 text-base font-medium cursor-pointer w-full text-left`}
            >
              Contact Us
            </button>
            <button
              onClick={() => {
                handleBookConsultationClick();
                setIsMenuOpen(false);
              }}
              className={`w-full mt-3 text-left ${activeTab === 'book-consultation' ? 'bg-white text-[#1A1A1A]' : 'bg-[#E8C5B0] text-[#1A1A1A]'} px-5 py-2 rounded-md font-medium hover:bg-white transition duration-300 cursor-pointer`}
            >
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
