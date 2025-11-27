
import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#00a3c8] text-white pt-16 pb-8 border-t-4 border-[#0085a3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">JIT Mess</h3>
            <p className="text-blue-100 leading-relaxed text-sm">
              Providing quality food and a comfortable dining environment for the Jeppiaar Institute of Technology community.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white hover:text-[#00a3c8] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white hover:text-[#00a3c8] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="bg-white/20 p-2 rounded-full hover:bg-white hover:text-[#00a3c8] transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/30 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3 text-blue-100">
              <li><a href="#home" className="hover:text-white hover:translate-x-1 transition-all inline-block">Home</a></li>
              <li><a href="#about" className="hover:text-white hover:translate-x-1 transition-all inline-block">About Mess</a></li>
              <li><a href="#menu" className="hover:text-white hover:translate-x-1 transition-all inline-block">Daily Menu</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Feedback</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-white/30 pb-2 inline-block">Contact</h4>
            <div className="space-y-4 text-blue-100">
              <div className="flex items-start">
                <Phone className="w-5 h-5 mr-3 mt-1 shrink-0" />
                <span>Mess Incharge: <br/><strong className="text-white">98765 43210</strong></span>
              </div>
              <div className="flex items-start">
                <Mail className="w-5 h-5 mr-3 mt-1 shrink-0" />
                <span>mess@jit.edu</span>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 mt-1 shrink-0" />
                <span>Jeppiaar Institute of Technology,<br/>Kunnam, Sunguvarchatram,<br/>Sriperumbudur - 631604</span>
              </div>
            </div>
          </div>

          {/* Timings */}
          <div>
             <h4 className="text-lg font-bold mb-6 border-b border-white/30 pb-2 inline-block">Service Timings</h4>
             <ul className="space-y-2 text-blue-100 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-1"><span>Breakfast</span> <span className="font-semibold">07:30 - 09:00 AM</span></li>
                <li className="flex justify-between border-b border-white/10 pb-1"><span>Lunch</span> <span className="font-semibold">12:30 - 02:00 PM</span></li>
                <li className="flex justify-between border-b border-white/10 pb-1"><span>Dinner</span> <span className="font-semibold">07:30 - 09:00 PM</span></li>
             </ul>
          </div>

        </div>

        <div className="border-t border-white/20 pt-8 text-center text-blue-100 text-sm">
          <p>&copy; {new Date().getFullYear()} Jeppiaar Institute of Technology – Mess Management System</p>
        </div>
      </div>
    </footer>
  );
};
