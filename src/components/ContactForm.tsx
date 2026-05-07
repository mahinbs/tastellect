
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();
  const { ref: faqRef, isVisible: faqVisible } = useScrollAnimation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry! We will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <div className="pt-24 bg-white">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div ref={headerRef} className={`text-center mb-12 transition-all duration-1000 ${headerVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Book a Consultation</h2>
          <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">
            Ready to transform your chocolate business? Fill out the form below and one of our experts will contact you shortly.
          </p>
        </div>

        <div ref={formRef} className={`grid grid-cols-1 lg:grid-cols-3 gap-10 transition-all duration-1000 ${formVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-[#F7EFE6] p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-[#381E1F] font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[#381E1F] font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="company" className="block text-[#381E1F] font-medium mb-2">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[#381E1F] font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="service" className="block text-[#381E1F] font-medium mb-2">Service of Interest *</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335] bg-white"
                >
                  <option value="">Select a service</option>
                  <option value="New Product Development">New Product Development</option>
                  <option value="Factory Audits">Factory Audits</option>
                  <option value="Scrap Reduction">Scrap Reduction</option>
                  <option value="QC Lab Setup">QC Lab Setup</option>
                  <option value="Automation Strategy">Automation Strategy</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-[#381E1F] font-medium mb-2">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-md border border-[#C8B68E] focus:outline-none focus:ring-2 focus:ring-[#9B2335]"
                  placeholder="Tell us about your project or inquiry..."
                ></textarea>
              </div>

              <div className="flex items-center mb-6">
                <input
                  type="checkbox"
                  id="consent"
                  required
                  className="w-4 h-4 text-[#9B2335] border-[#C8B68E] rounded focus:ring-[#9B2335]"
                />
                <label htmlFor="consent" className="ml-2 text-sm text-[#6A4E42]">
                  I consent to Tastellect processing my data to contact me regarding my inquiry. *
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#9B2335] text-white px-6 py-3 rounded-md font-medium hover:bg-opacity-90 transition duration-300 cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#1A1A1A] p-8 rounded-lg shadow-md h-full">
              <h3 className="text-xl font-bold text-[#E8C5B0] mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="text-[#C8B68E] mt-1 mr-4" size={20} />
                  <div>
                    <p className="text-white font-medium">Our Location</p>
                    <p className="text-[#F7EFE6]">LGCL Stonescape</p>
                    <p className="text-[#F7EFE6]">No.5, Chikkagubbi Main Road</p>
                    <p className="text-[#F7EFE6]">Chikkagubbi Village, Bangalore 560077</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="text-[#C8B68E] mt-1 mr-4" size={20} />
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-[#F7EFE6]">+91 9902444325</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="text-[#C8B68E] mt-1 mr-4" size={20} />
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <p className="text-[#F7EFE6]">info@tastellect.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="text-[#C8B68E] mt-1 mr-4" size={20} />
                  <div>
                    <p className="text-white font-medium">Business Hours</p>
                    <p className="text-[#F7EFE6]">Monday - Friday: 9:00 AM - 5:00 PM</p>
                    <p className="text-[#F7EFE6]">Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-medium text-[#E8C5B0] mb-4">Connect With Us</h4>
                <div className="flex space-x-4">
                  <a
                    href="https://www.linkedin.com/in/kotireddy-vanukuri-96a42612a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="w-10 h-10 rounded-full bg-[#381E1F] flex items-center justify-center text-[#C8B68E] hover:bg-[#9B2335] transition duration-300 cursor-pointer"
                  >
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#381E1F] flex items-center justify-center text-[#C8B68E] hover:bg-[#9B2335] transition duration-300 cursor-pointer">
                    <Twitter size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#381E1F] flex items-center justify-center text-[#C8B68E] hover:bg-[#9B2335] transition duration-300 cursor-pointer">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#381E1F] flex items-center justify-center text-[#C8B68E] hover:bg-[#9B2335] transition duration-300 cursor-pointer">
                    <Facebook size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={faqRef} className={`bg-[#F7EFE6] py-16 mt-16 rounded-lg transition-all duration-1000 ${faqVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#381E1F] mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-[#6A4E42] max-w-3xl mx-auto">
                Find answers to common questions about our consultation process.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  question: "What happens after I submit my inquiry?",
                  answer: "One of our consultants will review your information and contact you within 24-48 business hours to schedule an initial consultation call."
                },
                {
                  question: "Is the initial consultation free?",
                  answer: "Yes, we offer a complimentary 30-minute consultation to understand your needs and determine how we can best assist you."
                },
                {
                  question: "Do you work with businesses outside the US?",
                  answer: "Absolutely! We provide consulting services to chocolate and confectionery businesses worldwide, with experience in over 20 countries."
                },
                {
                  question: "What information should I prepare for the consultation?",
                  answer: "It's helpful to have a clear idea of your challenges, goals, and timeline. Any relevant production data or product specifications are also useful."
                }
              ].map((faq, index) => (
                <div
                  key={index}
                  className={`bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-700 hover:scale-105 transform ${faqVisible ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                  style={{ animationDelay: faqVisible ? `${index * 200}ms` : '0ms' }}
                >
                  <h3 className="text-xl font-semibold text-[#381E1F] mb-3">{faq.question}</h3>
                  <p className="text-[#6A4E42]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
