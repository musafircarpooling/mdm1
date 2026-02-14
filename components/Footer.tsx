
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-stone-800 pb-12 mb-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-xl font-bold mb-4">MDM <span className="gold-text">MINERALS</span></h3>
            <p className="text-sm leading-relaxed">
              Pakistan's leading pioneer in mining and mineral processing. Delivering luxury natural stone solutions globally.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/collections" className="hover:text-white transition-colors">Our Collections</Link></li>
              <li><Link to="/specifications" className="hover:text-white transition-colors">Technical Data</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">Headquarters</h4>
            <address className="not-italic text-sm space-y-2">
              <p>C-46 Chaghi Road</p>
              <p>Marble City Hub, Pakistan</p>
              <p>Email: info@mdm-minerals.com</p>
            </address>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-widest text-xs">Newsletter</h4>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-stone-800 border-none px-4 py-2 w-full text-sm text-stone-300 focus:ring-1 focus:ring-gold"
              />
              <button className="gold-bg text-stone-900 px-4 py-2 font-bold uppercase text-xs">Join</button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Mohmand Dada Minerals. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
