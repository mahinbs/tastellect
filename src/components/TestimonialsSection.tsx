
import React from 'react';
import { Star } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const TestimonialsSection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const testimonials = [
    {
      name: "Rajesh Sharma",
      role: "Operations Head, Biscuit Manufacturing Company",
      content: "We engaged for cost reduction in our biscuit manufacturing unit, and the results were immediate. Within 3 months, we achieved nearly 12% reduction in production cost through process improvements and better material utilization. Highly practical approach.",
      rating: 5,
      avatar: "RS"
    },
    {
      name: "Neha Verma",
      role: "Director, Food Processing Startup",
      content: "The end-to-end support for our greenfield food processing plant was exceptional. From layout planning to vendor selection, everything was handled professionally, helping us start operations ahead of schedule.",
      rating: 5,
      avatar: "NV"
    },
    {
      name: "Amit Kulkarni",
      role: "Factory Manager, Confectionery Unit",
      content: "Our production efficiency improved significantly after implementing the suggested changes. Line balancing and automation inputs helped us increase output by almost 18% without additional manpower.",
      rating: 5,
      avatar: "AK"
    },
    {
      name: "Priya Nair",
      role: "Founder, Premium Bakery Brand",
      content: "The expertise in cookie and biscuit formulation is outstanding. The developed products had excellent taste, texture, and shelf life - ready for commercial scale.",
      rating: 5,
      avatar: "PN"
    },
    {
      name: "Suresh Reddy",
      role: "Business Owner, FMCG Startup",
      content: "Unlike theoretical consultants, the guidance here is highly practical and implementation-focused. Every recommendation is backed by real industry experience.",
      rating: 5,
      avatar: "SR"
    },
    {
      name: "Vikram Mehta",
      role: "Managing Partner, Food Manufacturing Unit",
      content: "The consulting fee was recovered within a few months through cost savings alone. The ROI-driven approach makes this service extremely valuable.",
      rating: 5,
      avatar: "VM"
    }
  ];

  return (
    <div ref={ref} className="py-12 sm:py-16 bg-[#F7EFE6]">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#381E1F] mb-3 sm:mb-4">What Our Clients Say</h2>
          <p className="text-base sm:text-lg text-[#6A4E42] max-w-3xl mx-auto px-4">
            Hear from businesses we have helped improve manufacturing performance and profitability.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white p-6 sm:p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-700 hover:scale-105 transform ${isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              style={{ animationDelay: isVisible ? `${index * 200}ms` : '0ms' }}
            >
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-[#6A4E42] italic mb-4 sm:mb-6 text-sm sm:text-base">"{testimonial.content}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#C8B68E] rounded-full flex items-center justify-center mr-3 sm:mr-4">
                  <span className="text-white font-bold text-sm sm:text-base">{testimonial.avatar}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-[#381E1F] text-sm sm:text-base">{testimonial.name}</h4>
                  <p className="text-xs sm:text-sm text-[#6A4E42]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
