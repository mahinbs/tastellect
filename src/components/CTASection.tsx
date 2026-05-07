
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

import { useNavigate } from 'react-router-dom';

interface CTASectionProps {
  setActiveTab: (tab: string) => void;
}

const CTASection: React.FC<CTASectionProps> = ({ setActiveTab }) => {
  const { ref, isVisible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <div ref={ref} className="py-12 sm:py-16 bg-[#381E1F]">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`lg:flex lg:items-center lg:justify-between transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="lg:w-3/5 text-center lg:text-left mb-6 lg:mb-0">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Looking to start or scale your food business?</h2>
            <p className="text-base sm:text-lg text-[#F7EFE6] px-4 lg:px-0">
              Book a Free 30-Min Consultation Today
            </p>
          </div>
          <div className="lg:w-2/5 lg:text-right text-center">
            <button
              onClick={() => navigate('/book-consultation')}
              className="bg-[#9B2335] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer hover:scale-105 transform"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
