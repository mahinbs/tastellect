
import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Calendar, Clock, CheckCircle, Users, Award, Globe } from 'lucide-react';

const BookConsultation: React.FC = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    industry: '',
    message: ''
  });

  const services = [
    'New Product Development',
    'Factory Audits',
    'Scrap Reduction',
    'QC Lab Setup',
    'Automation Strategy',
    'Supply Chain Optimization',
    'Other'
  ];

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for booking a consultation! We will contact you shortly to confirm your appointment.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      industry: '',
      message: ''
    });
    setSelectedService('');
    setSelectedDate('');
    setSelectedTime('');
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="pt-24 bg-[#F7EFE6]">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#381E1F] mb-6">Book Your Free Consultation</h1>
            <p className="text-xl text-[#6A4E42] max-w-3xl mx-auto">
              Schedule a personalized consultation with our chocolate industry experts. We'll discuss your challenges,
              goals, and how we can help transform your business.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <CheckCircle className="w-12 h-12 text-[#9B2335] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#381E1F] mb-2">Free 30-Minute Session</h3>
              <p className="text-[#6A4E42]">No cost, no obligation. Get expert advice tailored to your specific needs.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Users className="w-12 h-12 text-[#9B2335] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#381E1F] mb-2">Expert Consultants</h3>
              <p className="text-[#6A4E42]">Work with industry veterans with decades of chocolate manufacturing experience.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <Award className="w-12 h-12 text-[#9B2335] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#381E1F] mb-2">Proven Results</h3>
              <p className="text-[#6A4E42]">Join 200+ companies that have improved their operations with our guidance.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold text-[#381E1F] mb-6">Schedule Your Consultation</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#381E1F] font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-[#381E1F] font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#381E1F] font-medium mb-2">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label className="block text-[#381E1F] font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#381E1F] font-medium mb-2">Industry/Business Type</label>
                  <input
                    type="text"
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    placeholder="e.g., Chocolate Manufacturing, Confectionery, Bakery"
                  />
                </div>

                <div>
                  <label className="block text-[#381E1F] font-medium mb-2">Service of Interest *</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335] bg-white"
                  >
                    <option value="">Select a service</option>
                    {services.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#381E1F] font-medium mb-2">Preferred Date *</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#381E1F] font-medium mb-2">Preferred Time *</label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335] bg-white"
                    >
                      <option value="">Select a time</option>
                      {timeSlots.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[#381E1F] font-medium mb-2">Tell us about your project or challenge</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    placeholder="Describe your current challenges, goals, or what you'd like to discuss..."
                  />
                </div>

                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    className="w-4 h-4 text-[#9B2335] border-[#C8B68E] rounded focus:ring-[#9B2335]"
                  />
                  <label htmlFor="consent" className="ml-2 text-sm text-[#6A4E42]">
                    I consent to Tastellect processing my data to contact me regarding my consultation. *
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#9B2335] text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300"
                >
                  Book My Free Consultation
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <div className="bg-[#1A1A1A] p-8 rounded-lg text-white">
                <h3 className="text-xl font-bold text-[#E8C5B0] mb-4">What to Expect</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Calendar className="text-[#C8B68E] mt-1 mr-4" size={20} />
                    <div>
                      <p className="font-medium">Flexible Scheduling</p>
                      <p className="text-[#F7EFE6] text-sm">Choose a time that works for you. We accommodate all time zones.</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="text-[#C8B68E] mt-1 mr-4" size={20} />
                    <div>
                      <p className="font-medium">30-Minute Deep Dive</p>
                      <p className="text-[#F7EFE6] text-sm">Focused discussion on your specific challenges and opportunities.</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Globe className="text-[#C8B68E] mt-1 mr-4" size={20} />
                    <div>
                      <p className="font-medium">Video Conference</p>
                      <p className="text-[#F7EFE6] text-sm">Virtual meeting via Zoom, Teams, or your preferred platform.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-[#381E1F] mb-4">Why Choose Tastellect?</h3>
                <ul className="space-y-3 text-[#6A4E42]">
                  <li className="flex items-start">
                    <CheckCircle className="text-[#9B2335] mt-1 mr-3 flex-shrink-0" size={16} />
                    <span>25+ years of chocolate industry experience</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-[#9B2335] mt-1 mr-3 flex-shrink-0" size={16} />
                    <span>Worked with 200+ companies worldwide</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-[#9B2335] mt-1 mr-3 flex-shrink-0" size={16} />
                    <span>Proven track record of improving efficiency by 30%</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-[#9B2335] mt-1 mr-3 flex-shrink-0" size={16} />
                    <span>End-to-end solutions from concept to market</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookConsultation;
