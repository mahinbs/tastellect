import React from 'react';
import Navigation from '../components/Navigation';
import { Star, Lightbulb, Handshake, Leaf, FlaskConical, Factory, Microscope, ChartLine, GraduationCap, Users, Globe, Award, Rocket, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import AboutSection from '../components/AboutSection';
import Footer from '@/components/Footer';

const About: React.FC = () => {
  const heroAnimation = useScrollAnimation();
  const missionAnimation = useScrollAnimation(0.1, 200);
  const timelineAnimation = useScrollAnimation(0.1, 300);
  const expertiseAnimation = useScrollAnimation(0.1, 400);
  const teamAnimation = useScrollAnimation(0.1, 500);
  const consultancyAnimation = useScrollAnimation(0.1, 500);
  const ctaAnimation = useScrollAnimation(0.1, 600);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation activeTab="about" setActiveTab={() => { }} />

      {/* Hero Section */}
      <div ref={heroAnimation.ref} className="relative min-h-[80vh] flex items-center">
        <div className="absolute inset-0 overflow-hidden bg-[#1A1A1A]">
          <img
            src="/lovable-uploads/b544ff54-f543-4ead-9197-6c5a29fa9c8c.png"
            alt="Chocolate splash with pieces"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#381E1F]/90 via-[#381E1F]/60 to-transparent"></div>
        </div>
        <div className="relative w-full max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
          <div className={`max-w-4xl transition-all duration-1000 ${heroAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-[#9B2335]/20 text-[#F7EFE6] rounded-full text-sm font-medium mb-4 backdrop-blur-sm border border-[#F7EFE6]/20">
                TASTELLECT CONSULT STUDIO
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Engineering Profitable Food &
                <span className="block text-[#F7EFE6] mt-2">Packaging Manufacturing Systems</span>
              </h1>
            </div>
            <p className="text-lg sm:text-xl text-[#F7EFE6]/90 mb-8 leading-relaxed max-w-2xl">
              We deliver end-to-end solutions in plant engineering, process optimization, product development, and strategic scale-up across food and allied industries.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#9B2335] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#9B2335]/90 transition-all duration-300 hover:scale-105 transform cursor-pointer text-center shadow-lg">
                Leadership Credentials
              </button>
              <button className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-lg font-medium hover:bg-white/10 hover:border-white/50 transition-all duration-300 hover:scale-105 transform cursor-pointer text-center backdrop-blur-sm">
                Our Journey
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* About Us Component */}
      <AboutSection hideButton={true} />

      {/* Mission & Values Section */}
      <div ref={missionAnimation.ref} className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-1000 ${missionAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Our Commitment */}
            <div>
              <h2 className="text-3xl font-bold text-[#381E1F] mb-6">Our Commitment</h2>
              <p className="text-xl text-[#6A4E42] leading-relaxed border-l-4 border-[#9B2335] pl-6 italic">
                We design, optimize, and scale manufacturing systems that deliver measurable profitability, operational stability, and sustainable growth.
              </p>
            </div>
            {/* Ideal Clients */}
            <div>
              <h2 className="text-3xl font-bold text-[#381E1F] mb-6">Ideal Clients</h2>
              <ul className="space-y-4">
                {[
                  "Food & packaging MSMEs",
                  "Investor-led greenfield projects",
                  "Export-focused producer companies",
                  "Plants requiring operational turnaround",
                  "Entrepreneurs entering food or disposable packaging sectors"
                ].map((client, idx) => (
                  <li key={idx} className="flex items-center text-[#6A4E42] text-lg bg-[#F7EFE6] p-4 rounded-lg shadow-sm">
                    <CheckCircle2 className="text-[#9B2335] w-6 h-6 mr-4 flex-shrink-0" />
                    <span className="font-medium">{client}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Credentials Photo Section */}
      <div ref={teamAnimation.ref} className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-12 transition-all duration-1000 ${teamAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Leadership Credentials</h2>
            <p className="text-lg text-[#6A4E42] max-w-4xl mx-auto mb-10">Led by extensive real-world experience across massive manufacturing systems.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-left max-w-4xl mx-auto mb-12">
              {[
                "27+ years in large-scale food manufacturing leadership",
                "Multiple greenfield plant executions",
                "Certified Energy Auditor cum Manager",
                "IGBC Accredited Professional",
                "International training in confectionery manufacturing",
                "Strong technical foundation in oils, fats & cocoa systems"
              ].map((credential, idx) => (
                <div key={idx} className="flex items-start">
                  <Star className="text-[#9B2335] w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-[#6A4E42] font-medium text-lg">{credential}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`relative rounded-lg overflow-hidden shadow-lg transition-all duration-1000 delay-300 ${teamAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <img
              src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=6052&auto=format&fit=crop&ixlib=rb-4.0.3"
              alt="Tastellect team members working together"
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#381E1F] via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Our Collaborative Approach</h3>
              <p className="text-[#F7EFE6] text-lg">Working together to deliver innovative solutions for the chocolate industry</p>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Focus */}
      <div ref={timelineAnimation.ref} className="py-16 sm:py-20 lg:py-24 bg-[#F7EFE6]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${timelineAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Industry Focus</h2>
            <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">Providing specialized manufacturing and engineering expertise across five primary sectors.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              "Confectionery & Chocolate",
              "Cocoa Processing",
              "Edible Oil & Refinery Systems",
              "Value-added Agricultural Products",
              "Party Paper Plates & Cups Manufacturing"
            ].map((industry, index) => (
              <div key={index} className={`bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-2 border-t-4 border-[#9B2335] ${timelineAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: timelineAnimation.isVisible ? `${index * 100}ms` : '0ms' }}>
                <p className="text-[#381E1F] font-semibold text-lg">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Core Expertise */}
      <div ref={expertiseAnimation.ref} className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${expertiseAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Core Expertise</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Factory,
                title: "Greenfield & Brownfield Project Execution",
                points: ["Feasibility studies & techno-commercial evaluation", "Capex planning & cost optimization", "Equipment selection (India & international sourcing support)", "Plant layout engineering & utilities planning", "Installation & commissioning oversight", "Capacity expansion & modernization strategy"],
              },
              {
                icon: ChartLine,
                title: "Manufacturing Excellence & Cost Optimization",
                points: ["Process loss reduction", "Yield improvement & OEE enhancement", "Energy audits & utility cost reduction", "Automation & process control integration", "Lean implementation & waste elimination", "Refinery loss reduction (edible oils & fats)"],
              },
              {
                icon: FlaskConical,
                title: "Product Development & Industrial Scale-Up",
                points: ["Chocolate & compound formulation", "Chewy candies, jellies & panned products", "Functional & health confectionery", "Cocoa processing (bean to liquor, butter & powder)", "Specialty fats & oil systems", "Shelf-life optimization & stability design"],
              },
              {
                icon: Microscope,
                title: "Party Paper Plates & Cups Manufacturing Setup",
                points: ["Complete plant setup advisory", "Machine selection & vendor evaluation", "Raw material sourcing strategy", "Cost modeling & ROI planning", "Production flow design", "Quality & hygiene systems implementation"],
              },
              {
                icon: Globe,
                title: "Strategic Advisory & Export Enablement",
                points: ["Backward integration feasibility", "Make vs Buy analysis", "Investment evaluation", "Export-ready product planning", "Cost benchmarking & margin modeling"],
              }
            ].map((item, index) => (
              <div key={index} className={`bg-[#F7EFE6] p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-700 hover:scale-105 transform ${expertiseAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: expertiseAnimation.isVisible ? `${index * 100}ms` : '0ms' }}>
                <div className="w-16 h-16 bg-[#E8C5B0] bg-opacity-30 rounded-full flex items-center justify-center mb-6">
                  <item.icon className="text-[#9B2335] w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#381E1F] mb-3">{item.title}</h3>
                <p className="text-[#6A4E42] mb-4 font-medium">{item.intro}</p>
                <ul className="list-disc pl-5 mb-4 text-[#6A4E42] space-y-1">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <p className="text-[#9B2335] font-semibold border-t border-[#E8C5B0] pt-4 mt-auto">
                  <span className="text-[#381E1F]">Goal:</span> {item.goal}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Consultancy Scope */}
      <div ref={consultancyAnimation.ref} className="py-16 sm:py-20 lg:py-24 bg-[#F7EFE6]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${consultancyAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Project Consultancy Scope</h2>
            <h3 className="text-xl font-semibold text-[#9B2335] mb-4">End-to-End Execution Support for Chocolate and Confectionery Projects</h3>
            <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">
              We guide you through every phase of your project lifecycle—from initial feasibility to post-launch optimization—ensuring unparalleled operational readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-20">
            {[
              {
                title: "1. Feasibility Study & Business Case",
                points: ["Market demand and competitor analysis", "Product portfolio planning (SKUs, formats)", "Financial viability, payback & ROI estimation", "CapEx and OpEx budgeting", "Location analysis and infrastructure suitability"]
              },
              {
                title: "2. Concept to Commissioning Planning",
                points: ["Defining project goals, scale, and capacity", "Preparation of detailed project charter and timelines", "Phase-wise investment and scale-up roadmap", "Resource and vendor planning"]
              },
              {
                title: "3. Plant Layout & Infrastructure Design",
                points: ["Custom layout planning (process flow, hygiene zoning)", "Space optimization for utilities, storage, and future expansion", "Material, manpower, and waste flow mapping", "HVAC, ETP/STP, and compressed air requirements"]
              },
              {
                title: "4. Machinery & Technology Selection",
                points: ["Identification of suitable process technology (batch/continuous)", "Vendor shortlisting and technical comparison", "Coordination for FAT (Factory Acceptance Test)", "Integration of automation and digital controls (SCADA/PLC)"]
              },
              {
                title: "5. Utility & Auxiliary Systems Planning",
                points: ["Sizing and designing boilers, chillers, compressors, and RO plants", "Energy and water usage optimization", "Fire safety, electrical load, and lighting design", "Green building and sustainability integration (IGBC/GMP compliant)"]
              },
              {
                title: "6. Procurement & Vendor Management",
                points: ["Floating RFQs and evaluating technical & commercial bids", "Negotiation support with OEMs and service providers", "Vendor coordination for delivery and installation", "AMC & spare parts planning"]
              },
              {
                title: "7. Project Execution & Site Supervision",
                points: ["Project scheduling (Gantt chart/MS Project)", "Daily/weekly monitoring and progress reporting", "Contractor coordination and civil-mechanical-electrical work supervision", "Site HSE monitoring and risk mitigation"]
              },
              {
                title: "8. Commissioning & Trials",
                points: ["Utility trials and dry runs", "Product trials, adjustments, and recipe calibration", "Trial production and packaging validation", "SOPs, training, and documentation handover"]
              },
              {
                title: "9. Quality & Compliance Readiness",
                points: ["HACCP, GMP, and ISO standards implementation", "Plant hygiene, pest control & quality lab setup", "Support for regulatory approvals and certifications"]
              },
              {
                title: "10. Post-Commissioning Support",
                points: ["Handholding support during scale-up", "KPI benchmarking (OEE, yield, productivity)", "Continuous improvement roadmap", "Training for operations, maintenance & QA teams"]
              }
            ].map((step, index) => (
              <div key={index} className={`bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-700 hover:scale-105 transform border-l-4 border-[#9B2335] ${consultancyAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: consultancyAnimation.isVisible ? `${index * 50}ms` : '0ms' }}>
                <h3 className="text-xl font-bold text-[#381E1F] mb-4">{step.title}</h3>
                <ul className="space-y-2">
                  {step.points.map((point, i) => (
                    <li key={i} className="flex items-start text-[#6A4E42]">
                      <div className="w-1.5 h-1.5 bg-[#E8C5B0] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={`bg-[#381E1F] rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden transition-all duration-1000 delay-500 ${consultancyAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#9B2335] rounded-full filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#E8C5B0] rounded-full filter blur-3xl opacity-10 transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-[#E8C5B0] mb-8 text-center md:text-left">What Differentiates Us</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "27+ years from real plant-floor execution",
                  "Capex and Opex-focused engineering mindset",
                  "Vendor-neutral advisory",
                  "Integrated energy & sustainability expertise",
                  "Proven ability to translate R&D into scalable production",
                  "Experience executing multi-location greenfield projects"
                ].map((reason, idx) => (
                  <div key={idx} className="flex items-center text-white text-lg">
                    <CheckCircle2 className="text-[#9B2335] w-6 h-6 mr-4 flex-shrink-0" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Models */}
      <div ref={ctaAnimation.ref} className="py-16 sm:py-20 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-12 transition-all duration-1000 ${ctaAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Engagement Models</h2>
          </div>
          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${ctaAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              "Project-based consulting",
              "Retainer advisory",
              "Performance-linked improvement programs",
              "Technical due diligence"
            ].map((model, idx) => (
              <div key={idx} className="bg-[#F7EFE6] border border-[#E8C5B0]/50 p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[#381E1F] font-semibold text-lg">{model}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div ref={ctaAnimation.ref} className="py-16 sm:py-20 lg:py-24 bg-[#F7EFE6]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`bg-white rounded-lg p-10 md:p-16 shadow-lg transition-all duration-1000 ${ctaAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="md:flex md:items-center md:justify-between">
              <div className="md:w-3/5 mb-8 md:mb-0">
                <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Tastellect Consult Studio</h2>
                <h3 className="text-xl font-semibold text-[#9B2335] mb-4">Where Process Meets Profit</h3>
                <p className="text-lg text-[#6A4E42]">Ready to transform your manufacturing systems? Contact us today to schedule a consultation with our expert team and discover how we can help you achieve sustainable commercial success.</p>
              </div>
              <div className="md:w-2/5 md:text-right">
                <button
                  onClick={() => window.location.href = '/contact'}
                  className="bg-[#9B2335] text-white px-8 py-4 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer whitespace-nowrap">
                  Contact Us Today
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
