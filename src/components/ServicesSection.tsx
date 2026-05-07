
import React from 'react';
import { Factory, TrendingUp, FlaskConical, Settings, PackageSearch } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      icon: Factory,
      title: "Plant Setup Consulting",
      description: "Layout planning, machinery selection, and utility design."
    },
    {
      icon: TrendingUp,
      title: "Cost Optimization",
      description: "Yield improvement, waste reduction, and process efficiency."
    },
    {
      icon: FlaskConical,
      title: "Product Development",
      description: "Cookies (Osmania, Jeera, Premium filled), confectionery and chocolates, and long shelf-life formulations."
    },
    {
      icon: Settings,
      title: "Process & Automation",
      description: "Line balancing, automation solutions, and productivity improvement."
    },
    {
      icon: PackageSearch,
      title: "Vendor & Sourcing Support",
      description: "Raw material sourcing, packaging optimization, and cost benchmarking."
    }
  ];

  return (
    <div ref={ref} className="py-16 sm:py-20 md:py-24 bg-[#1A1A1A]">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E8C5B0] mb-3 sm:mb-4">Core Services</h2>
          <p className="text-base sm:text-lg text-white max-w-3xl mx-auto px-4">
            Practical consulting support designed to improve manufacturing performance and profitability.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-[#1A1A1A] rounded-lg shadow-md hover:shadow-lg transition-all duration-700 overflow-hidden border border-[#333333] hover:border-[#9B2335] group hover:scale-105 transform ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              style={{ animationDelay: isVisible ? `${index * 200}ms` : '0ms' }}
            >
              <div className="p-4 sm:p-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#C8B68E] bg-opacity-20 rounded-full flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-opacity-30 transition duration-300">
                  <service.icon className="text-[#C8B68E] w-6 h-6 sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[#E8C5B0] mb-2">{service.title}</h3>
                <p className="text-sm sm:text-base text-white">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={`text-center mt-8 sm:mt-10 transition-all duration-1000 delay-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}></div>
      </div>
    </div>
  );
};

export default ServicesSection;
