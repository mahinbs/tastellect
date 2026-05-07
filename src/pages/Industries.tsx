import React, { useState } from 'react';
import { ChevronRight, Menu, X, Factory, Wrench, Candy, Sprout, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const Industries: React.FC = () => {
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('challenges');
  const heroAnimation = useScrollAnimation();
  const challengesAnimation = useScrollAnimation();
  const successStoriesAnimation = useScrollAnimation();

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation activeTab="industries" setActiveTab={() => { }} />

      {/* Hero Section */}
      <div className="relative pt-24">
        <div className="absolute inset-0 overflow-hidden bg-[#1A1A1A]">
          <img
            src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=1440&h=600&fit=crop"
            alt="Tastellect Industries"
            className="w-full h-full object-cover object-top animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#381E1F] to-transparent opacity-80"></div>
        </div>
        <div className="relative max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div ref={heroAnimation.ref} className={`max-w-2xl transition-all duration-1000 ${heroAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">Our Industries</h2>
            <p className="text-lg text-[#F7EFE6] mb-8">Tastellect brings specialized expertise to every segment of the chocolate industry. From artisan chocolatiers to global manufacturers, we understand the unique challenges and opportunities in each sector.</p>
            <button className="bg-[#9B2335] text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer whitespace-nowrap">Explore Industries</button>
          </div>
        </div>
      </div>

      {/* Industry Categories */}
      <div className="py-20 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Specialized Industry Expertise</h2>
            <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">Discover how our tailored consulting services address the unique needs of different chocolate industry segments.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {/* Industry 1: Chocolate Manufacturing */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=400&fit=crop"
                  alt="Chocolate Manufacturing"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <Factory className="text-[#9B2335] w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Chocolate Manufacturing</h3>
                <p className="text-[#6A4E42] mb-4">Helping large-scale chocolate producers optimize operations, increase efficiency, and maintain consistent quality across high-volume production lines.</p>
                <button
                  onClick={() => setActiveIndustry(activeIndustry === 'manufacturing' ? null : 'manufacturing')}
                  className="text-[#9B2335] font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer"
                >
                  Learn More
                  <ChevronRight className={`ml-2 w-4 h-4 transition-transform duration-300 ${activeIndustry === 'manufacturing' ? 'transform rotate-90' : ''}`} />
                </button>
                {activeIndustry === 'manufacturing' && (
                  <div className="mt-4 pt-4 border-t border-[#E8C5B0] border-opacity-30">
                    <div className="flex mb-4">
                      <button
                        onClick={() => setActiveTab('challenges')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'challenges' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Challenges
                      </button>
                      <button
                        onClick={() => setActiveTab('solutions')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'solutions' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Solutions
                      </button>
                      <button
                        onClick={() => setActiveTab('success')}
                        className={`px-3 py-1 ${activeTab === 'success' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Success Stories
                      </button>
                    </div>
                    {activeTab === 'challenges' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Maintaining quality at scale</li>
                          <li>Optimizing production efficiency</li>
                          <li>Reducing waste and energy consumption</li>
                          <li>Meeting regulatory requirements globally</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'solutions' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Production line optimization</li>
                          <li>Quality control system implementation</li>
                          <li>Energy efficiency programs</li>
                          <li>Regulatory compliance strategies</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'success' && (
                      <div className="bg-[#F7EFE6] p-4 rounded-lg">
                        <p className="text-[#381E1F] italic text-sm mb-2">"After implementing Tastellect's recommendations, we increased our production throughput by 32% while reducing energy costs by 18%."</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Industry 2: Sugar Confectionery */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=600&h=400&fit=crop"
                  alt="Sugar Confectionery"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <Candy className="text-[#9B2335] w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Sugar Confectionery</h3>
                <p className="text-[#6A4E42] mb-4">Expert formulation and scaling for toffees, lollipops, eclairs, jellies, and hard boiled candies.</p>
                <button
                  onClick={() => setActiveIndustry(activeIndustry === 'sugar' ? null : 'sugar')}
                  className="text-[#9B2335] font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer"
                >
                  Learn More
                  <ChevronRight className={`ml-2 w-4 h-4 transition-transform duration-300 ${activeIndustry === 'sugar' ? 'transform rotate-90' : ''}`} />
                </button>
                {activeIndustry === 'sugar' && (
                  <div className="mt-4 pt-4 border-t border-[#E8C5B0] border-opacity-30">
                    <div className="flex mb-4">
                      <button
                        onClick={() => setActiveTab('challenges')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'challenges' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Challenges
                      </button>
                      <button
                        onClick={() => setActiveTab('solutions')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'solutions' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Solutions
                      </button>
                      <button
                        onClick={() => setActiveTab('success')}
                        className={`px-3 py-1 ${activeTab === 'success' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Success Stories
                      </button>
                    </div>
                    {activeTab === 'challenges' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Shelf life extension without staleness</li>
                          <li>Controlling moisture migration</li>
                          <li>Developing unique flavor profiles</li>
                          <li>Managing seasonal temperature impact</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'solutions' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Advanced recipe formulation</li>
                          <li>Temperature & humidity process controls</li>
                          <li>Flavor and color stability planning</li>
                          <li>Packaging moisture barriers</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'success' && (
                      <div className="bg-[#F7EFE6] p-4 rounded-lg">
                        <p className="text-[#381E1F] italic text-sm mb-2">"Tastellect stabilized our jelly line, completely eliminating our weeping and sticking issues during summer months."</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Industry 3: Gums and Chewing Confections */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600&h=400&fit=crop"
                  alt="Gums and Chewing Confections"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <Wrench className="text-[#9B2335] w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Gums and Chewing Confections</h3>
                <p className="text-[#6A4E42] mb-4">Advanced process stabilization and ingredient interaction for chewing and bubble gums.</p>
                <button
                  onClick={() => setActiveIndustry(activeIndustry === 'gums' ? null : 'gums')}
                  className="text-[#9B2335] font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer"
                >
                  Learn More
                  <ChevronRight className={`ml-2 w-4 h-4 transition-transform duration-300 ${activeIndustry === 'gums' ? 'transform rotate-90' : ''}`} />
                </button>
                {activeIndustry === 'gums' && (
                  <div className="mt-4 pt-4 border-t border-[#E8C5B0] border-opacity-30">
                    <div className="flex mb-4">
                      <button
                        onClick={() => setActiveTab('challenges')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'challenges' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Challenges
                      </button>
                      <button
                        onClick={() => setActiveTab('solutions')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'solutions' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Solutions
                      </button>
                      <button
                        onClick={() => setActiveTab('success')}
                        className={`px-3 py-1 ${activeTab === 'success' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Success Stories
                      </button>
                    </div>
                    {activeTab === 'challenges' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Flavor retention during chewing</li>
                          <li>Base texture and plasticity consistency</li>
                          <li>Preventing sugar crystallization</li>
                          <li>Specialized mixing equipment needs</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'solutions' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Encapsulated flavor technology integration</li>
                          <li>Gum base formulation and optimization</li>
                          <li>Extrusion and rolling line design</li>
                          <li>Conditioning room parameter setup</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'success' && (
                      <div className="bg-[#F7EFE6] p-4 rounded-lg">
                        <p className="text-[#381E1F] italic text-sm mb-2">"Their expertise helped us extend flavor life by 40% and scale our bubble gum operations into three new regions seamlessly."</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Industry 4: Nutraceutical and Functional Confectionery */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl lg:col-start-auto md:col-span-2 lg:col-span-1">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop"
                  alt="Nutraceutical Confectionery"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <Sprout className="text-[#9B2335] w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Nutraceutical Confectionery</h3>
                <p className="text-[#6A4E42] mb-4">Balancing functional, health-oriented ingredients with superior taste and texture.</p>
                <button
                  onClick={() => setActiveIndustry(activeIndustry === 'nutraceutical' ? null : 'nutraceutical')}
                  className="text-[#9B2335] font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer"
                >
                  Learn More
                  <ChevronRight className={`ml-2 w-4 h-4 transition-transform duration-300 ${activeIndustry === 'nutraceutical' ? 'transform rotate-90' : ''}`} />
                </button>
                {activeIndustry === 'nutraceutical' && (
                  <div className="mt-4 pt-4 border-t border-[#E8C5B0] border-opacity-30">
                    <div className="flex mb-4">
                      <button
                        onClick={() => setActiveTab('challenges')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'challenges' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Challenges
                      </button>
                      <button
                        onClick={() => setActiveTab('solutions')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'solutions' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Solutions
                      </button>
                      <button
                        onClick={() => setActiveTab('success')}
                        className={`px-3 py-1 ${activeTab === 'success' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Success Stories
                      </button>
                    </div>
                    {activeTab === 'challenges' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Masking bitter functional ingredients</li>
                          <li>Navigating supplement regulations</li>
                          <li>Heat degradation of active compounds</li>
                          <li>Ensuring consistent dosage distribution</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'solutions' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Advanced taste-masking and flavoring</li>
                          <li>Cold/low-heat processing techniques</li>
                          <li>Homogeneity validation and testing SOPs</li>
                          <li>Regulatory compliant labeling claims</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'success' && (
                      <div className="bg-[#F7EFE6] p-4 rounded-lg">
                        <p className="text-[#381E1F] italic text-sm mb-2">"With Tastellect, we engineered a vitamin-infused gummy line that passed strict dosage homogeneity tests while tasting incredible."</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Industry 5: Boutique and Artisanal Chocolate Brands */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl md:col-start-auto md:max-w-md md:mx-auto lg:mx-0 lg:max-w-none">
              <div className="h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&h=400&fit=crop"
                  alt="Boutique and Artisanal Chocolate Brands"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <span className="text-[#9B2335] text-2xl">🍫</span>
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Boutique and Artisanal Brands</h3>
                <p className="text-[#6A4E42] mb-4">Scaling premium and craft chocolate makers while maintaining signature quality and profile.</p>
                <button
                  onClick={() => setActiveIndustry(activeIndustry === 'artisan' ? null : 'artisan')}
                  className="text-[#9B2335] font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer"
                >
                  Learn More
                  <ChevronRight className={`ml-2 w-4 h-4 transition-transform duration-300 ${activeIndustry === 'artisan' ? 'transform rotate-90' : ''}`} />
                </button>
                {activeIndustry === 'artisan' && (
                  <div className="mt-4 pt-4 border-t border-[#E8C5B0] border-opacity-30">
                    <div className="flex mb-4">
                      <button
                        onClick={() => setActiveTab('challenges')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'challenges' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Challenges
                      </button>
                      <button
                        onClick={() => setActiveTab('solutions')}
                        className={`mr-4 px-3 py-1 ${activeTab === 'solutions' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Solutions
                      </button>
                      <button
                        onClick={() => setActiveTab('success')}
                        className={`px-3 py-1 ${activeTab === 'success' ? 'text-[#9B2335] border-b-2 border-[#9B2335]' : 'text-[#6A4E42]'}`}
                      >
                        Success Stories
                      </button>
                    </div>
                    {activeTab === 'challenges' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Scaling production without quality loss</li>
                          <li>Developing signature flavor profiles</li>
                          <li>Sourcing premium ingredients</li>
                          <li>Managing seasonal demands</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'solutions' && (
                      <div>
                        <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                          <li>Artisanal production optimization</li>
                          <li>Signature flavor development</li>
                          <li>Premium ingredient sourcing</li>
                          <li>Capacity planning strategies</li>
                        </ul>
                      </div>
                    )}
                    {activeTab === 'success' && (
                      <div className="bg-[#F7EFE6] p-4 rounded-lg">
                        <p className="text-[#381E1F] italic text-sm mb-2">"Tastellect helped us scale our production by 150% while completely maintaining our artisanal batch quality."</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Industry Challenges & Solutions */}
      <div ref={challengesAnimation.ref} className="py-20 bg-[#F7EFE6]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${challengesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Industry Challenges & Solutions</h2>
            <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">Our consulting services address the specific challenges faced by each segment of the chocolate industry.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Chocolate Manufacturing */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-1000 ${challengesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: challengesAnimation.isVisible ? '200ms' : '0ms' }}>
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#E8C5B0] bg-opacity-50 rounded-full flex items-center justify-center mr-4">
                    <Factory className="text-[#9B2335] w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#381E1F]">Chocolate Manufacturing</h3>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Key Challenges</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Maintaining quality at scale</li>
                    <li>Optimizing production efficiency</li>
                    <li>Reducing waste and energy consumption</li>
                    <li>Meeting regulatory requirements globally</li>
                  </ul>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Our Solutions</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Production line optimization</li>
                    <li>Quality control system implementation</li>
                    <li>Energy efficiency programs</li>
                    <li>Regulatory compliance strategies</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sugar Confectionery */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-1000 ${challengesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: challengesAnimation.isVisible ? '300ms' : '0ms' }}>
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#E8C5B0] bg-opacity-50 rounded-full flex items-center justify-center mr-4">
                    <Candy className="text-[#9B2335] w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#381E1F]">Sugar Confectionery</h3>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Key Challenges</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Shelf life extension without staleness</li>
                    <li>Controlling moisture migration</li>
                    <li>Developing unique flavor profiles</li>
                    <li>Managing seasonal temperature impact</li>
                  </ul>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Our Solutions</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Advanced recipe formulation</li>
                    <li>Temperature & humidity process controls</li>
                    <li>Flavor and color stability planning</li>
                    <li>Packaging moisture barriers</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Gums and Chewing Confections */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-1000 ${challengesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: challengesAnimation.isVisible ? '400ms' : '0ms' }}>
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#E8C5B0] bg-opacity-50 rounded-full flex items-center justify-center mr-4">
                    <Wrench className="text-[#9B2335] w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#381E1F]">Gums & Chewing Confections</h3>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Key Challenges</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Flavor retention during chewing</li>
                    <li>Base texture and plasticity consistency</li>
                    <li>Preventing sugar crystallization</li>
                    <li>Specialized mixing equipment needs</li>
                  </ul>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Our Solutions</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Encapsulated flavor technology integration</li>
                    <li>Gum base formulation and optimization</li>
                    <li>Extrusion and rolling line design</li>
                    <li>Conditioning room parameter setup</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Nutraceutical and Functional Confectionery */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-1000 ${challengesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: challengesAnimation.isVisible ? '500ms' : '0ms' }}>
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#E8C5B0] bg-opacity-50 rounded-full flex items-center justify-center mr-4">
                    <Sprout className="text-[#9B2335] w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#381E1F]">Nutraceutical Confectionery</h3>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Key Challenges</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Masking bitter functional ingredients</li>
                    <li>Navigating supplement regulations</li>
                    <li>Heat degradation of active compounds</li>
                    <li>Ensuring consistent dosage distribution</li>
                  </ul>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Our Solutions</h4>
                  <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                    <li>Advanced taste-masking and flavoring</li>
                    <li>Cold/low-heat processing techniques</li>
                    <li>Homogeneity validation and testing SOPs</li>
                    <li>Regulatory compliant labeling claims</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Boutique and Artisanal Chocolate Brands */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-1000 lg:col-span-2 lg:max-w-3xl lg:mx-auto ${challengesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: challengesAnimation.isVisible ? '600ms' : '0ms' }}>
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-[#E8C5B0] bg-opacity-50 rounded-full flex items-center justify-center mr-4">
                    <span className="text-[#9B2335] text-2xl">🍫</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#381E1F]">Boutique and Artisanal Brands</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="mb-6 md:mb-0">
                    <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Key Challenges</h4>
                    <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                      <li>Scaling production without quality loss</li>
                      <li>Developing signature flavor profiles</li>
                      <li>Sourcing premium ingredients</li>
                      <li>Managing seasonal demands</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-[#9B2335] mb-3">Our Solutions</h4>
                    <ul className="list-disc pl-5 text-[#6A4E42] space-y-2">
                      <li>Artisanal production optimization</li>
                      <li>Signature flavor development</li>
                      <li>Premium ingredient sourcing</li>
                      <li>Capacity planning strategies</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div ref={successStoriesAnimation.ref} className="py-20 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${successStoriesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Industry Success Stories</h2>
            <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">See how our consulting services have transformed businesses across different sectors of the chocolate industry.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Success Story 1 */}
            <div className={`bg-[#F7EFE6] rounded-lg overflow-hidden shadow-md transition-all duration-1000 ${successStoriesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: successStoriesAnimation.isVisible ? '200ms' : '0ms' }}>
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img
                    src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop"
                    alt="Chocolate Manufacturing Success Story"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="md:w-3/5 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#9B2335] rounded-full flex items-center justify-center mr-3">
                      <Factory className="text-white w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#381E1F]">Chocolate Manufacturing</h3>
                      <p className="text-sm text-[#9B2335]">Global Chocolate Enterprises</p>
                    </div>
                  </div>
                  <p className="text-[#6A4E42] mb-4">This large manufacturer faced production bottlenecks and rising energy costs.</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">32%</p>
                      <p className="text-xs text-[#6A4E42]">Efficiency Improvement</p>
                    </div>
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">18%</p>
                      <p className="text-xs text-[#6A4E42]">Energy Cost Reduction</p>
                    </div>
                  </div>
                  <button className="text-[#9B2335] text-sm font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer">
                    Read Full Case Study
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Success Story 2 */}
            <div className={`bg-[#F7EFE6] rounded-lg overflow-hidden shadow-md transition-all duration-1000 ${successStoriesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: successStoriesAnimation.isVisible ? '300ms' : '0ms' }}>
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img
                    src="https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&h=300&fit=crop"
                    alt="Sugar Confectionery Success Story"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="md:w-3/5 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#9B2335] rounded-full flex items-center justify-center mr-3">
                      <Candy className="text-white w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#381E1F]">Sugar Confectionery</h3>
                      <p className="text-sm text-[#9B2335]">Sweet Peaks Co.</p>
                    </div>
                  </div>
                  <p className="text-[#6A4E42] mb-4">Struggled with weaning and sticking issues during summer months.</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">100%</p>
                      <p className="text-xs text-[#6A4E42]">Elimination of Sticking</p>
                    </div>
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">12+mo</p>
                      <p className="text-xs text-[#6A4E42]">Shelf Life Extended</p>
                    </div>
                  </div>
                  <button className="text-[#9B2335] text-sm font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer">
                    Read Full Case Study
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Success Story 3 */}
            <div className={`bg-[#F7EFE6] rounded-lg overflow-hidden shadow-md transition-all duration-1000 ${successStoriesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: successStoriesAnimation.isVisible ? '400ms' : '0ms' }}>
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img
                    src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=300&fit=crop"
                    alt="Gums and Chewing Confections Success Story"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="md:w-3/5 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#9B2335] rounded-full flex items-center justify-center mr-3">
                      <Wrench className="text-white w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#381E1F]">Gums and Chewing Confections</h3>
                      <p className="text-sm text-[#9B2335]">Bubble Burst Brands</p>
                    </div>
                  </div>
                  <p className="text-[#6A4E42] mb-4">Desired to expand operations while extending the flavor retention of their product lines.</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">40%</p>
                      <p className="text-xs text-[#6A4E42]">Longer Flavor Life</p>
                    </div>
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">3</p>
                      <p className="text-xs text-[#6A4E42]">New Regions Scaled</p>
                    </div>
                  </div>
                  <button className="text-[#9B2335] text-sm font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer">
                    Read Full Case Study
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Success Story 4 */}
            <div className={`bg-[#F7EFE6] rounded-lg overflow-hidden shadow-md transition-all duration-1000 ${successStoriesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: successStoriesAnimation.isVisible ? '500ms' : '0ms' }}>
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img
                    src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop"
                    alt="Nutraceutical Confectionery Success Story"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="md:w-3/5 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#9B2335] rounded-full flex items-center justify-center mr-3">
                      <Sprout className="text-white w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#381E1F]">Nutraceutical Confectionery</h3>
                      <p className="text-sm text-[#9B2335]">Vitality Gummies</p>
                    </div>
                  </div>
                  <p className="text-[#6A4E42] mb-4">Needed to mask the bitter taste of complex functional ingredients while passing strict homogeneity tests.</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">100%</p>
                      <p className="text-xs text-[#6A4E42]">Pass Rate on Dosages</p>
                    </div>
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">A+</p>
                      <p className="text-xs text-[#6A4E42]">Taste Panel Score</p>
                    </div>
                  </div>
                  <button className="text-[#9B2335] text-sm font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer">
                    Read Full Case Study
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Success Story 5 */}
            <div className={`bg-[#F7EFE6] rounded-lg overflow-hidden shadow-md transition-all duration-1000 lg:col-span-2 lg:max-w-3xl lg:mx-auto ${successStoriesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: successStoriesAnimation.isVisible ? '600ms' : '0ms' }}>
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img
                    src="https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=300&fit=crop"
                    alt="Boutique and Artisanal Chocolate Brands Success Story"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="md:w-3/5 p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#9B2335] rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm">🍫</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#381E1F]">Boutique and Artisanal</h3>
                      <p className="text-sm text-[#9B2335]">Elysian Chocolates</p>
                    </div>
                  </div>
                  <p className="text-[#6A4E42] mb-4">This boutique chocolatier struggled with production capacity limitations that prevented expansion to new markets while maintaining their signature quality.</p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">150%</p>
                      <p className="text-xs text-[#6A4E42]">Production Increase</p>
                    </div>
                    <div className="bg-white p-3 rounded-md text-center">
                      <p className="text-2xl font-bold text-[#9B2335]">0%</p>
                      <p className="text-xs text-[#6A4E42]">Quality Loss</p>
                    </div>
                  </div>
                  <button className="text-[#9B2335] text-sm font-medium flex items-center hover:text-[#381E1F] transition duration-300 cursor-pointer">
                    Read Full Case Study
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Consultation CTA */}
      <div className="py-20 bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=1440&h=500&fit=crop"
            alt="Chocolate Industry Background"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="bg-[#381E1F] bg-opacity-90 rounded-lg p-10 md:p-16 shadow-xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-[#E8C5B0] mb-4">Ready to Transform Your Chocolate Business?</h2>
              <p className="text-lg text-white max-w-3xl mx-auto">Schedule a consultation with our industry specialists to discuss your specific challenges and discover how Tastellect can help you achieve your business goals.</p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-[#E8C5B0] mb-2 font-medium">Your Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] border-none"
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label className="block text-[#E8C5B0] mb-2 font-medium">Company Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] border-none"
                    placeholder="Your Company"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-[#E8C5B0] mb-2 font-medium">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] border-none"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[#E8C5B0] mb-2 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] border-none"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-[#E8C5B0] mb-2 font-medium">Industry Sector</label>
                  <select className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] appearance-none border-none bg-white">
                    <option value="">Select your industry...</option>
                    <option value="manufacturing">Chocolate Manufacturing</option>
                    <option value="sugar">Sugar Confectionery</option>
                    <option value="gums">Gums and Chewing Confections</option>
                    <option value="nutraceutical">Nutraceutical Confectionery</option>
                    <option value="boutique">Boutique and Artisanal Chocolate</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#E8C5B0] mb-2 font-medium">Primary Challenge</label>
                  <select className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] appearance-none border-none bg-white">
                    <option value="">Select a challenge...</option>
                    <option value="production">Production Efficiency</option>
                    <option value="quality">Quality Control</option>
                    <option value="product">Product Development</option>
                    <option value="sourcing">Ingredient Sourcing</option>
                    <option value="sustainability">Sustainability</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="mb-8">
                <label className="block text-[#E8C5B0] mb-2 font-medium">Tell Us About Your Business</label>
                <textarea
                  className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] border-none h-32"
                  placeholder="Please describe your business, challenges, and goals..."
                ></textarea>
              </div>
              <div className="text-center">
                <button className="bg-[#9B2335] text-white px-8 py-4 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer whitespace-nowrap">Schedule Your Industry Consultation</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div >
  );
};

export default Industries;
