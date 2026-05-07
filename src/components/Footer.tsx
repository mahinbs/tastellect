import React from 'react';
import { MapPin, Phone, Mail, Linkedin, Twitter, Instagram, Facebook, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#381E1F] text-white py-8 sm:py-12">
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1 */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start mb-3 sm:mb-4">
              <img
                src="/lovable-uploads/dea752a4-ec26-41b3-953e-4e814fbffa8a.png"
                alt="Tastellect Logo"
                className="w-8 h-8 mr-2"
              />
              <h3 className="text-lg sm:text-xl font-bold">Tastellect</h3>
            </div>
            <p className="text-[#F7EFE6] mb-3 sm:mb-4 text-sm sm:text-base">Premium consulting services for the chocolate and confectionery industry since 2026.</p>
            <div className="flex justify-center sm:justify-start space-x-4">
              <a
                href="https://www.linkedin.com/in/kotireddy-vanukuri-96a42612a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-[#C8B68E] hover:text-white transition duration-300 cursor-pointer"
              >
                <Linkedin size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-[#C8B68E] hover:text-white transition duration-300 cursor-pointer">
                <Twitter size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-[#C8B68E] hover:text-white transition duration-300 cursor-pointer">
                <Instagram size={18} className="sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-[#C8B68E] hover:text-white transition duration-300 cursor-pointer">
                <Facebook size={18} className="sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-[#F7EFE6] hover:text-[#C8B68E] transition duration-300 cursor-pointer text-sm sm:text-base">New Product Development</a></li>
              <li><a href="#" className="text-[#F7EFE6] hover:text-[#C8B68E] transition duration-300 cursor-pointer text-sm sm:text-base">Factory Audits</a></li>
              <li><a href="#" className="text-[#F7EFE6] hover:text-[#C8B68E] transition duration-300 cursor-pointer text-sm sm:text-base">Scrap Reduction</a></li>
              <li><a href="#" className="text-[#F7EFE6] hover:text-[#C8B68E] transition duration-300 cursor-pointer text-sm sm:text-base">QC Lab Setup</a></li>
              <li><a href="#" className="text-[#F7EFE6] hover:text-[#C8B68E] transition duration-300 cursor-pointer text-sm sm:text-base">Automation Strategy</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Contact Us</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start justify-center sm:justify-start">
                <MapPin className="text-[#C8B68E] mt-1 mr-2 sm:mr-3 flex-shrink-0" size={14} />
                <div className="text-xs sm:text-sm">
                  <span className="text-[#F7EFE6] block">LGCL Stonescape</span>
                  <span className="text-[#F7EFE6] block">No.5, Chikkagubbi Main Road</span>
                  <span className="text-[#F7EFE6] block">Chikkagubbi Village, Bangalore 560077</span>
                </div>
              </li>
              <li className="flex items-center justify-center sm:justify-start">
                <Phone className="text-[#C8B68E] mr-2 sm:mr-3" size={14} />
                <span className="text-[#F7EFE6] text-xs sm:text-sm">+91 9902444325</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start">
                <Mail className="text-[#C8B68E] mr-2 sm:mr-3" size={14} />
                <span className="text-[#F7EFE6] text-xs sm:text-sm">info@tastellect.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Newsletter</h3>
            <p className="text-[#F7EFE6] mb-3 sm:mb-4 text-sm sm:text-base">Subscribe to our newsletter for industry insights and updates.</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-3 sm:px-4 py-2 flex-1 rounded-l-md sm:rounded-r-none rounded-r-md focus:outline-none text-[#381E1F] border-none text-sm"
              />
              <button className="bg-[#C8B68E] text-[#381E1F] px-3 sm:px-4 py-2 rounded-r-md sm:rounded-l-none rounded-l-md hover:bg-opacity-90 transition duration-300 cursor-pointer flex items-center justify-center">
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-[#6A4E42] mt-8 sm:mt-10 pt-4 sm:pt-6 text-center">
          <p className="text-[#F7EFE6] text-sm">&copy; {new Date().getFullYear()} Tastellect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
