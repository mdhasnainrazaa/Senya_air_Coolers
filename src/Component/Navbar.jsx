import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/about' },
    { name: 'Client/Project', href: '/#client' },
    { name: 'Contact', href: '/contact' },

  ];

  return (
    <nav className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center relative">

          {/* 1. Logo Section (Left) */}
          <div className="flex-shrink-0 flex items-center z-10">
            <Link to="/" className="text-2xl font-black text-slate-800 tracking-tight hover:text-blue-600 transition-colors">
              SENYA <span className="text-blue-600">AIR COOLERS</span>
            </Link>
          </div>

          {/* 2. Desktop Menu - Shifted slightly Right */}
          {/* We use flex-grow and justify-center, but a smaller spacer on the right pushes it that way */}
          <div className="hidden md:flex flex-grow justify-center">
            <div className="flex space-x-10 ml-20"> {/* ml-20 adds that "little bit right" nudge */}
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-gray-700 hover:text-blue-600 font-semibold transition duration-300 border-b-2 border-transparent hover:border-blue-600 pb-1"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* 3. Mobile Menu Button */}
          <div className="md:hidden flex items-center z-10">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>

          {/* 4. The "Spacer" - making this smaller (w-20) pushes the menu right */}
          <div className="hidden md:block w-20"></div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-inner">
          <div className="px-6 pt-2 pb-6 space-y-2 text-right"> {/* Changed text-right for consistency */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block px-3 py-4 text-gray-800 hover:text-blue-600 border-b border-gray-50 text-lg font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;