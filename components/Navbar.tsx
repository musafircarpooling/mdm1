
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Collections', path: '/collections' },
    { name: 'Specifications', path: '/specifications' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-stone-950/95 backdrop-blur-md shadow-2xl py-3' 
          : 'bg-stone-900 py-5'
      } border-b border-white/5`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section matching image layout */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex flex-col group">
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl md:text-3xl font-black tracking-tight text-white">
                  MDM
                </span>
                <span className="text-2xl md:text-3xl font-bold tracking-tight gold-text">
                  MINERALS
                </span>
              </div>
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.35em] text-stone-400 font-medium -mt-1 group-hover:text-stone-300 transition-colors">
                Mohmand Dada Minerals
              </span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 py-1 ${
                    location.pathname === link.path 
                      ? 'gold-text' 
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 gold-bg rounded-full"></span>
                  )}
                </Link>
              ))}
              <Link 
                to="/contact" 
                className="gold-bg text-stone-900 px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Inquire Now
              </Link>
            </div>
          </div>
          
          {/* Mobile Menu Button - Stylized like the screenshot icon */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-stone-300 hover:text-white hover:gold-bg hover:text-stone-900 transition-all focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              <div className="w-6 h-5 flex flex-col justify-between items-end">
                <span className={`h-0.5 bg-current transition-all duration-300 ${isOpen ? 'w-6 translate-y-2 rotate-45' : 'w-6'}`}></span>
                <span className={`h-0.5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4'}`}></span>
                <span className={`h-0.5 bg-current transition-all duration-300 ${isOpen ? 'w-6 -translate-y-2 -rotate-45' : 'w-5'}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div 
        className={`md:hidden absolute w-full transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        } bg-stone-900 border-b border-white/10 shadow-2xl`}
      >
        <div className="px-4 pt-4 pb-10 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-4 rounded-sm text-sm font-bold uppercase tracking-widest border-l-4 transition-all ${
                location.pathname === link.path 
                  ? 'gold-text border-gold bg-stone-800' 
                  : 'text-stone-400 border-transparent hover:text-white hover:bg-stone-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 px-4">
            <Link 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className="block w-full text-center gold-bg text-stone-900 font-bold uppercase tracking-widest py-4 rounded-sm"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
