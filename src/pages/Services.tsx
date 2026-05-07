
import React, { useMemo, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Services: React.FC = () => {
  const [productionVolume, setProductionVolume] = useState('');
  const [currentCostPerKg, setCurrentCostPerKg] = useState('');
  const heroAnimation = useScrollAnimation();
  const modelsAnimation = useScrollAnimation();
  const savingsAnimation = useScrollAnimation();
  const calculatorAnimation = useScrollAnimation();
  const leadCaptureAnimation = useScrollAnimation();
  const ctaAnimation = useScrollAnimation();

  const calculator = useMemo(() => {
    const volume = Number(productionVolume) || 0;
    const cost = Number(currentCostPerKg) || 0;
    const currentMonthlyCost = volume * cost * 30;
    const estimatedReduction = currentMonthlyCost * 0.1;
    return {
      estimatedReduction,
      monthlyProfitImprovement: estimatedReduction
    };
  }, [productionVolume, currentCostPerKg]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation activeTab="services" setActiveTab={() => { }} />

      {/* Hero Section */}
      <div ref={heroAnimation.ref} className="relative pt-24 bg-[#1A1A1A]">
        <div className="relative max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className={`max-w-2xl transition-all duration-1000 ${heroAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">Costing & ROI</h2>
            <h3 className="text-2xl md:text-3xl font-semibold text-[#F7EFE6] mb-4">Engagement Models</h3>
            <p className="text-lg text-[#F7EFE6]">Flexible consulting models designed for quick support, project execution, and long-term continuous improvement.</p>
          </div>
        </div>
      </div>

      {/* Engagement Models */}
      <div ref={modelsAnimation.ref} className="py-20 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-1000 ${modelsAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Engagement Models</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl ${modelsAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: modelsAnimation.isVisible ? '200ms' : '0ms' }}>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">1. Consultation Call</h3>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Ideal for quick problem-solving</li>
                  <li>Process guidance & expert advice</li>
                  <li>Fee: Rs X/hour</li>
                </ul>
              </div>
            </div>

            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl ${modelsAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: modelsAnimation.isVisible ? '300ms' : '0ms' }}>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">2. Project-Based Consulting</h3>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Plant setup / cost optimization</li>
                  <li>End-to-end execution support</li>
                  <li>Custom pricing based on scope</li>
                </ul>
              </div>
            </div>

            <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-700 hover:shadow-xl ${modelsAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ animationDelay: modelsAnimation.isVisible ? '400ms' : '0ms' }}>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#381E1F] mb-3">3. Retainer Model</h3>
                <ul className="list-disc pl-5 text-[#6A4E42] space-y-2 mb-4">
                  <li>Monthly advisory support</li>
                  <li>Continuous improvement & monitoring</li>
                  <li>Rs X/month</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div ref={savingsAnimation.ref} className="py-16 bg-[#F7EFE6]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid md:grid-cols-2 gap-10 transition-all duration-1000 ${savingsAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div>
              <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Typical Cost Savings</h2>
              <ul className="space-y-3 text-[#6A4E42] text-lg">
                <li>- Yield improvement: +5%</li>
                <li>- Energy savings: -8%</li>
                <li>- Labour optimization: -10%</li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[#381E1F] mb-4">ROI Justification</h2>
              <p className="text-[#6A4E42] text-lg">
                Our consulting fees are typically recovered within 2-3 months through measurable cost savings and efficiency improvements.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#381E1F] mb-4">What You Get</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Detailed cost analysis report",
              "Process improvement plan",
              "SOPs & best practices",
              "Vendor & sourcing recommendations",
              "Plant layout guidance"
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 text-[#6A4E42]">
                <CheckCircle size={18} className="text-[#9B2335] mt-1 shrink-0" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div ref={calculatorAnimation.ref} className="py-16 bg-[#F7EFE6]">
        <div className={`max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${calculatorAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-[#381E1F] mb-2">Cost Savings Calculator</h2>
          <p className="text-[#6A4E42] mb-8">Inputs: Production volume (kg/day) and Current cost/kg</p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <input
              type="number"
              value={productionVolume}
              onChange={(e) => setProductionVolume(e.target.value)}
              placeholder="Production volume (kg/day)"
              className="w-full px-4 py-3 rounded-md border border-[#D9CFC7]"
            />
            <input
              type="number"
              value={currentCostPerKg}
              onChange={(e) => setCurrentCostPerKg(e.target.value)}
              placeholder="Current cost/kg"
              className="w-full px-4 py-3 rounded-md border border-[#D9CFC7]"
            />
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm text-[#381E1F]">
            <p className="mb-2">Estimated cost reduction: <span className="font-bold">Rs {calculator.estimatedReduction.toFixed(2)}/month</span></p>
            <p>Monthly profit improvement: <span className="font-bold">Rs {calculator.monthlyProfitImprovement.toFixed(2)}/month</span></p>
          </div>
        </div>
      </div>

      <div ref={leadCaptureAnimation.ref} className="py-16 bg-white">
        <div className={`max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${leadCaptureAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Lead Capture Section</h2>
          <p className="text-lg text-[#6A4E42] mb-4">Want a customized cost optimization plan?</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#9B2335] text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300">Request Proposal</button>
            <button className="bg-[#381E1F] text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300">Share Your Business Details</button>
          </div>
        </div>
      </div>

      <div ref={ctaAnimation.ref} className="py-16 bg-[#381E1F]">
        <div className={`max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${ctaAnimation.isVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8C5B0] mb-4">Your Trusted Partner for FMCG Manufacturing Excellence & Profitability</h2>
          <div className="mt-6">
            <button className="bg-[#9B2335] text-white px-8 py-4 rounded-md font-medium hover:bg-opacity-90 transition duration-300">Book Free Consultation</button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
