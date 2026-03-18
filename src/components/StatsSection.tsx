
import React from 'react';
import { CheckCircle, Microscope, TrendingUp } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const StatsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const stats = [
    {
      icon: CheckCircle,
      number: "30+",
      label: "Successful Projects"
    },
    {
      icon: Microscope,
      number: "25",
      label: "Years of R&D Expertise"
    },
    {
      icon: TrendingUp,
      number: "40%",
      label: "Average Profitability Increase"
    }
  ];

  return (
    <div ref={ref} className="py-12 sm:py-16 bg-white">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#381E1F] mb-3 sm:mb-4">Why Choose Us</h2>
          <p className="text-base sm:text-lg text-[#6A4E42] max-w-3xl mx-auto px-4">
            With decades of industry experience and a passion for chocolate, we deliver results that matter.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-4 sm:p-6 hover:bg-[#F7EFE6] rounded-lg transition-all duration-700 hover:scale-105 transform ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              style={{ animationDelay: isVisible ? `${index * 200}ms` : '0ms' }}
            >
              <div className="text-[#C8B68E] mb-3 sm:mb-4 flex justify-center">
                <stat.icon size={40} className="sm:w-12 sm:h-12" />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-[#381E1F] mb-2">{stat.number}</h3>
              <p className="text-lg sm:text-xl text-[#6A4E42]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
