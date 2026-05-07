
import React from 'react';
import { TrendingUp, Gauge, Timer, Recycle, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const StatsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const impactStats = [
    { icon: TrendingUp, number: "Up to 15%", label: "cost reduction" },
    { icon: Gauge, number: "10-20%", label: "improved production efficiency" },
    { icon: Timer, number: "Faster", label: "plant commissioning" },
    { icon: Recycle, number: "Lower", label: "wastage and improved yield" }
  ];

  const whyChooseUs = [
    "27+ years FMCG industry experience",
    "Expertise in biscuits, confectionery, Chocolates, Paper based packaging materials & Coffee",
    "Proven track record in large-scale manufacturing",
    "Practical, implementation-focused approach"
  ];

  return (
    <div ref={ref} className="py-12 sm:py-16 bg-white">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#381E1F] mb-3 sm:mb-4">Business Impact</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          {impactStats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-4 sm:p-6 hover:bg-[#F7EFE6] rounded-lg transition-all duration-700 hover:scale-105 transform ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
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

        <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#381E1F] mb-4 text-center">Why Choose Us</h3>
          <div className="max-w-4xl mx-auto space-y-3">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="flex items-start gap-3 text-[#6A4E42] text-base sm:text-lg">
                <CheckCircle className="text-[#9B2335] mt-1 shrink-0" size={18} />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
