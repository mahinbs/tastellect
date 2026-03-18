
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface HeroSectionProps {
  setActiveTab: (tab: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ setActiveTab }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className="relative pt-16 sm:pt-20 md:pt-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#1A1A1A]">
        <img
          src="/lovable-uploads/cc0e2716-e6bf-4d6a-ada6-2aa6ca957f8d.png"
          alt="Dynamic chocolate splash in a glass cup with artistic lighting"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      <div className="relative max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 md:py-36 lg:py-48">
        <div className={`max-w-2xl transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 sm:mb-6 drop-shadow-lg">
            Transforming Confectionery, Gums & Chocolate Businesses – One Recipe at a Time
          </h2>
          <p className="text-base sm:text-lg text-white mb-6 sm:mb-8 drop-shadow-md">
            Welcome to Tastellect – your end-to-end partner in confectionery innovation, strategy, and scale-up. We specialize in helping chocolate, sugar confectionery, and gum businesses turn ideas into commercially successful products.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={() => setActiveTab('contact')}
              className="bg-[#9B2335] text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300 hover:scale-105 transform cursor-pointer text-center"
            >
              Book a Consultation
            </button>
            <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-md font-medium hover:bg-white hover:bg-opacity-10 transition duration-300 hover:scale-105 transform cursor-pointer text-center">
              Explore Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
