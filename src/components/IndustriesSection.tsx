
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const IndustriesSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const industries = [
    {
      title: "Chocolate Manufacturing",
      description: "Optimized operational efficiency and quality consistency for mass production.",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=400&fit=crop"
    },
    {
      title: "Sugar Confectionery",
      description: "Expert formulation and scaling for toffees, lollipops, eclairs, jellies, and hard boiled candies.",
      image: "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=600&h=400&fit=crop"
    },
    {
      title: "Gums and Chewing Confections",
      description: "Advanced process stabilization and ingredient interaction for chewing and bubble gums.",
      image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600&h=400&fit=crop"
    },
    {
      title: "Nutraceutical Confectionery",
      description: "Balancing functional, health-oriented ingredients with superior taste and texture.",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop"
    },
    {
      title: "Boutique & Artisanal Brands",
      description: "Scaling premium and craft chocolate makers while maintaining signature quality and profile.",
      image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&h=400&fit=crop"
    }
  ];

  return (
    <div ref={ref} className="py-12 sm:py-16 bg-white">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#381E1F] mb-3 sm:mb-4">Industries We Serve</h2>
          <p className="text-base sm:text-lg text-[#6A4E42] max-w-3xl mx-auto px-4">
            Specialized consulting for all segments of the chocolate and confectionery market.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 justify-center">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`relative rounded-lg overflow-hidden h-48 sm:h-56 md:h-64 group cursor-pointer transition-all duration-700 hover:shadow-xl hover:-translate-y-1 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              style={{ animationDelay: isVisible ? `${index * 150}ms` : '0ms' }}
            >
              <img
                src={industry.image}
                alt={industry.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[rgba(56,30,31,0.6)] to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">{industry.title}</h3>
                <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500 opacity-0 group-hover:opacity-100">
                  <p className="text-[#F7EFE6] text-sm sm:text-base leading-relaxed">{industry.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndustriesSection;
