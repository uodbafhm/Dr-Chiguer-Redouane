
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DOCTOR_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'خدماتنا', path: '/services' },
    { name: 'حجز موعد', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Action Button (Left side in RTL) */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="bg-teal-600 text-white px-8 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-teal-600/10 hover:bg-teal-700 transition-all duration-300"
            >
              اتصل بنا
            </Link>
          </div>

          {/* Desktop Links (Center) */}
          <div className="hidden md:flex items-center space-x-12 space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative py-1 text-[15px] font-semibold transition-all duration-300 hover:text-teal-600 group ${
                  isActive(link.path) ? 'text-teal-700' : 'text-slate-600'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 right-0 h-1 bg-teal-500 rounded-full transition-all duration-300 ${
                  isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Brand/Logo Area (Right side in RTL) */}
          <div className="flex-shrink-0 flex flex-col items-end">
            <Link to="/" className="text-xl md:text-2xl font-bold text-teal-700 tracking-tight leading-none">
              {DOCTOR_INFO.name}
            </Link>
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold mt-1">
              طبيب وجراح أسنان • تطوان
            </span>
          </div>

          {/* Mobile Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-teal-600 focus:outline-none p-2"
            >
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 top-20 bg-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col p-6 space-y-6 text-right">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-2xl font-bold border-b border-slate-50 pb-4 ${
                isActive(link.path) ? 'text-teal-700' : 'text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="bg-teal-600 text-white w-full py-5 rounded-2xl text-center font-bold text-xl shadow-xl shadow-teal-600/30"
          >
            اتصل بنا الآن
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
