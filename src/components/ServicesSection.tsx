
import React from 'react';
import { Factory, FlaskConical, Settings, TrendingUp, Leaf, ShieldCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ServicesSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      icon: FlaskConical,
      title: "Product Development",
      description: "Recipes, prototyping, trials, and scaling your concepts to market-ready products."
    },
    {
      icon: Settings,
      title: "Process Design",
      description: "Line configuration, equipment selection, process stabilisation, and flow optimization."
    },
    {
      icon: Factory,
      title: "Factory Setup",
      description: "Complete plant layouts, machinery sourcing, commissioning, and ROI calculations."
    },
    {
      icon: TrendingUp,
      title: "Operational Excellence",
      description: "Delivering productivity gains, yield improvements, process SOPs, and superior quality."
    },
    {
      icon: Leaf,
      title: "Sustainability Solutions",
      description: "Integrating green manufacturing and energy-saving techniques into your operations."
    },
    {
      icon: ShieldCheck,
      title: "Regulatory & Compliance",
      description: "FSSAI, HACCP, international standards compliance support, and QC Lab setup."
    }
  ];

  return (
    <div ref={ref} className="py-16 sm:py-20 md:py-24 bg-[#1A1A1A]">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E8C5B0] mb-3 sm:mb-4">Our Specialized Services</h2>
          <p className="text-base sm:text-lg text-white max-w-3xl mx-auto px-4">
            Comprehensive consulting solutions tailored to elevate your chocolate and confectionery business.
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
        <div className={`text-center mt-8 sm:mt-10 transition-all duration-1000 delay-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button className="bg-[#6A4E42] text-white px-6 py-3 rounded-md font-medium hover:bg-[#381E1F] transition duration-300 hover:scale-105 transform cursor-pointer">
            View All Services
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
