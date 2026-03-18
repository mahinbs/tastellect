import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface AboutSectionProps {
    onLearnMore?: () => void;
    hideButton?: boolean;
}

const AboutSection: React.FC<AboutSectionProps> = ({ onLearnMore, hideButton = false }) => {
    const animation = useScrollAnimation(0.1, 100);

    return (
        <div ref={animation.ref} className="py-16 sm:py-20 lg:py-24 bg-white">
            <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center transition-all duration-1000 ${animation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

                    {/* Image Side */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group order-2 lg:order-1">
                        <div className="absolute inset-0 bg-[#9B2335] opacity-10 group-hover:opacity-0 transition-opacity duration-500 z-10"></div>
                        <img
                            src="/about-us-section.png"
                            alt="Tastellect Confectionery Experts"
                            className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                        {/* Decorative block */}
                        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#381E1F]/60 to-transparent mix-blend-multiply"></div>
                    </div>

                    {/* Content Side */}
                    <div className="space-y-6 order-1 lg:order-2">
                        <div className="inline-block px-4 py-2 bg-[#F7EFE6] text-[#9B2335] rounded-full text-sm font-semibold mb-2 border border-[#E8C5B0]">
                            Discover Our Story
                        </div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#381E1F] leading-tight">
                            Company Overview
                        </h2>
                        <div className="w-20 h-1.5 bg-[#9B2335] rounded-full"></div>

                        <p className="text-lg text-[#6A4E42] leading-relaxed mt-6">
                            <span className="font-bold text-[#381E1F]">Tastellect Consult Studio</span> is a specialized manufacturing advisory firm delivering end-to-end solutions in plant engineering, process optimization, product development, and strategic scale-up across food and allied industries.
                        </p>

                        <p className="text-lg text-[#6A4E42] leading-relaxed">
                            With 27+ years of hands-on manufacturing leadership experience, including execution of multiple greenfield projects in large FMCG environments, we bring deep technical expertise combined with strong commercial judgment.
                        </p>

                        <p className="text-lg text-[#381E1F] font-semibold leading-relaxed border-l-4 border-[#9B2335] pl-4 italic bg-[#F7EFE6] py-2">
                            We do not offer theoretical consulting. <br />
                            We deliver implementable, measurable manufacturing outcomes.
                        </p>

                        {!hideButton && (
                            <div className="pt-4">
                                <button
                                    onClick={onLearnMore}
                                    className="bg-[#381E1F] text-white px-8 py-3.5 rounded-lg font-medium hover:bg-[#9B2335] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1 flex items-center gap-2 cursor-pointer"
                                >
                                    Learn More About Our Journey
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AboutSection;
