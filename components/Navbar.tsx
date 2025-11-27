
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#00a3c8] shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between md:justify-center p-0 md:p-0 min-h-[60px]">
          
          {/* Mobile Menu Button (Visible only on mobile) */}
          <div className="flex w-full md:w-auto justify-between md:justify-center items-center md:hidden py-3">
             <span className="text-white font-bold text-lg md:hidden">Menu</span>
             <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="inline-flex items-center p-2 text-white rounded-lg hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
                aria-controls="navbar-default"
                aria-expanded={isOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
          </div>
          
          {/* Nav Links */}
          <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto transition-all duration-300`} id="navbar-default">
            <ul className="flex flex-col md:flex-row md:space-x-4 rtl:space-x-reverse font-medium text-lg pb-4 md:pb-0">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-3 px-6 text-white md:hover:bg-white md:hover:text-[#00a3c8] hover:bg-white/10 rounded-md transition-colors duration-200 text-center"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};
