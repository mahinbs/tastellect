
import React, { useState } from 'react';
import { ChevronRight, Menu, X, Check } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/TestimonialsSection';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<string | null>(null);
  const heroAnimation = useScrollAnimation();
  const servicesAnimation = useScrollAnimation();
  const packagesAnimation = useScrollAnimation();
  const projectConsultancyAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation activeTab="services" setActiveTab={() => { }} />

      {/* Hero Section */}
      <div ref={heroAnimation.ref} className="relative pt-24">
        <div className="absolute inset-0 overflow-hidden bg-[#1A1A1A]">
          <img
            src="/lovable-uploads/0eb0e554-ea91-42a7-9907-438992ccc58f.png"
            alt="Tastellect Services - Dynamic Chocolate Splash"
            className="w-full h-full object-cover object-center"
            style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
            onError={(e) => {
              console.log('Image failed to load:', e);
              (e.target as HTMLImageElement).style.display = 'none';
            }}
            onLoad={() => {
              console.log('Image loaded successfully');
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#381E1F] to-transparent opacity-80"></div>
        </div>
        <div className="relative max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className={`max-w-2xl transition-all duration-1000 ${heroAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">OUR SERVICES</h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-[#F7EFE6] mb-4">Tailored Solutions for Chocolate Industry Success</h3>
            <p className="text-lg text-[#F7EFE6] mb-8">At Tastellect, we offer comprehensive consulting services designed to empower Confectionery, Gums & Chocolate businesses of all sizes—from startups to global manufacturers. With decades of industry experience, we bring deep insight, precision, and innovation to every project.</p>
            <button className="bg-[#9B2335] text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer whitespace-nowrap">Explore Our Services</button>
          </div>
        </div>
      </div>

      {/* Service Categories */}
      <div ref={servicesAnimation.ref} className="py-20 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${servicesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Specialized Consulting Services</h2>
            <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">Discover how our tailored consulting services can transform your chocolate business and drive sustainable growth.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 - Product Development */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl group ${servicesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: servicesAnimation.isVisible ? '200ms' : '0ms' }}>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-[#9B2335] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Product Development</h3>
                <p className="text-[#6A4E42] mb-4">From concept to commercialization, our experts guide you through creating innovative chocolate products that captivate consumers and stand out in the market.</p>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Innovative recipe development</li>
                  <li>Prototyping & shelf-life studies</li>
                  <li>In-depth product trials</li>
                </ul>
              </div>
            </div>

            {/* Service 2 - Process Design */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl group ${servicesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: servicesAnimation.isVisible ? '300ms' : '0ms' }}>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-[#9B2335] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Process Design</h3>
                <p className="text-[#6A4E42] mb-4">Enhance your production efficiency by designing highly optimized process flows for chocolate and confectionery lines.</p>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Line configuration</li>
                  <li>Advanced equipment selection</li>
                  <li>Process stabilisation</li>
                </ul>
              </div>
            </div>

            {/* Service 3 - Factory Setup */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl group ${servicesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: servicesAnimation.isVisible ? '400ms' : '0ms' }}>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-[#9B2335] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Factory Setup</h3>
                <p className="text-[#6A4E42] mb-4">End-to-end execution support for establishing new factories, ensuring they are built for scale and long-term success.</p>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Space-optimized plant layouts</li>
                  <li>Machinery sourcing strategy</li>
                  <li>Commissioning & ROI calculations</li>
                </ul>
              </div>
            </div>

            {/* Service 4 - Operational Excellence */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl group ${servicesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: servicesAnimation.isVisible ? '500ms' : '0ms' }}>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-[#9B2335] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Operational Excellence</h3>
                <p className="text-[#6A4E42] mb-4">Drive continuous improvement on the factory floor to ensure operations run seamlessly with minimized waste.</p>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Productivity and yield enhancements</li>
                  <li>Comprehensive process SOPs</li>
                  <li>In-depth quality improvement</li>
                </ul>
              </div>
            </div>

            {/* Service 5 - Sustainability Solutions */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl group ${servicesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: servicesAnimation.isVisible ? '600ms' : '0ms' }}>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-[#9B2335] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">5</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Sustainability Solutions</h3>
                <p className="text-[#6A4E42] mb-4">Implement environmentally responsible practices that reduce your carbon footprint while maintaining product quality.</p>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Green manufacturing integration</li>
                  <li>Energy-saving techniques</li>
                  <li>Waste reduction strategy</li>
                </ul>
              </div>
            </div>

            {/* Service 6 - Regulatory & Compliance */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl group ${servicesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: servicesAnimation.isVisible ? '700ms' : '0ms' }}>
              <div className="p-6">
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 bg-[#9B2335] rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">6</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">Regulatory & Compliance</h3>
                <p className="text-[#6A4E42] mb-4">Ensure consistent product excellence and strict compliance with local and global production standards.</p>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>FSSAI & HACCP training</li>
                  <li>International standards support</li>
                  <li>Comprehensive lab setup</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Pricing Packages */}
      <div ref={packagesAnimation.ref} className="py-20 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${packagesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Consulting Packages</h2>
            <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">Choose the consulting package that best fits your business needs and goals. All packages can be customized to address your specific challenges.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Package */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl hover:translate-y-[-5px] ${packagesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: packagesAnimation.isVisible ? '200ms' : '0ms' }}>
              <div className="bg-[#6A4E42] py-6 px-8 text-center">
                <h3 className="text-2xl font-bold text-white">Basic Consultation</h3>
                <p className="text-[#E8C5B0] mt-1">For small businesses & startups</p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-[#381E1F]">$2,500</span>
                  <span className="text-[#6A4E42] ml-2">/ month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Initial business assessment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Monthly virtual consulting (8 hours)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Basic process optimization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Quality control guidance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Email support</span>
                  </li>
                </ul>
                <button className="w-full bg-[#6A4E42] text-white py-3 rounded-md font-medium hover:bg-[#381E1F] transition duration-300 cursor-pointer whitespace-nowrap">Get Started</button>
              </div>
            </div>

            {/* Professional Package */}
            <div className={`bg-white rounded-lg shadow-xl overflow-hidden transition-all duration-700 hover:shadow-2xl hover:translate-y-[-10px] transform scale-105 z-10 border-2 border-[#9B2335] ${packagesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: packagesAnimation.isVisible ? '400ms' : '0ms' }}>
              <div className="bg-[#9B2335] py-6 px-8 text-center relative">
                <div className="absolute top-0 right-0 bg-[#E8C5B0] text-[#381E1F] text-xs font-bold px-4 py-1 transform translate-y-[-50%] rotate-0 rounded-md">MOST POPULAR</div>
                <h3 className="text-2xl font-bold text-white">Professional Package</h3>
                <p className="text-[#E8C5B0] mt-1">For growing businesses</p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-[#381E1F]">$5,000</span>
                  <span className="text-[#6A4E42] ml-2">/ month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Comprehensive business assessment</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Monthly consulting (20 hours)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Advanced process optimization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Product development support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Quality control system implementation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Quarterly on-site visits</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Priority email and phone support</span>
                  </li>
                </ul>
                <button className="w-full bg-[#9B2335] text-white py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer whitespace-nowrap">Get Started</button>
              </div>
            </div>

            {/* Enterprise Package */}
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl hover:translate-y-[-5px] ${packagesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: packagesAnimation.isVisible ? '600ms' : '0ms' }}>
              <div className="bg-[#381E1F] py-6 px-8 text-center">
                <h3 className="text-2xl font-bold text-white">Enterprise Solutions</h3>
                <p className="text-[#E8C5B0] mt-1">For established manufacturers</p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-[#381E1F]">Custom</span>
                  <span className="text-[#6A4E42] ml-2">pricing</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Full-scale business transformation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Dedicated consulting team</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Complete manufacturing optimization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">R&D partnership</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Comprehensive quality management</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">Regular on-site support</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#9B2335] mt-1 mr-3">✓</span>
                    <span className="text-[#6A4E42]">24/7 priority support</span>
                  </li>
                </ul>
                <button className="w-full bg-[#381E1F] text-white py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer whitespace-nowrap">Contact Us</button>
              </div>
            </div>
          </div>
          <div className={`text-center mt-10 transition-all duration-1000 delay-700 ${packagesAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-[#6A4E42]">All packages require a minimum 3-month commitment. Custom solutions available for specific project needs.</p>
          </div>
        </div>
      </div>

      {/* Client Testimonials */}
      <TestimonialsSection />

      {/* Enhanced Consultation CTA */}
      <div ref={ctaAnimation.ref} className="py-20 bg-[#1A1A1A] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1545139181-72da06726954?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1440&q=80"
            alt="Chocolate Background"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className={`bg-[#381E1F] bg-opacity-90 rounded-lg p-10 md:p-16 shadow-xl transition-all duration-1000 ${ctaAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-[#E8C5B0] mb-4">Ready to Transform Your Chocolate Business?</h2>
              <p className="text-lg text-white max-w-3xl mx-auto">Schedule a consultation with our expert team to discuss your specific challenges and discover how Tastellect can help you achieve your business goals.</p>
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
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-[#E8C5B0] mb-2 font-medium">Service Interest</label>
                <div className="relative">
                  <select className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] appearance-none border-none bg-white">
                    <option value="">Select a service...</option>
                    <option value="product">Product Development</option>
                    <option value="process_design">Process Design</option>
                    <option value="factory_setup">Factory Setup</option>
                    <option value="operational_excellence">Operational Excellence</option>
                    <option value="sustainability">Sustainability Solutions</option>
                    <option value="regulatory">Regulatory & Compliance</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                    <ChevronRight className="text-[#6A4E42] w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="mb-8">
                <label className="block text-[#E8C5B0] mb-2 font-medium">Tell Us About Your Needs</label>
                <textarea
                  className="w-full px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9B2335] text-[#381E1F] border-none h-32"
                  placeholder="Please describe your business challenges and goals..."
                ></textarea>
              </div>
              <div className="text-center">
                <button className="bg-[#9B2335] text-white px-8 py-4 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer whitespace-nowrap">Schedule Your Consultation</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
