
import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import { HOME_FEATURES, STATS, PRODUCTS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-start overflow-hidden px-4 sm:px-8 lg:px-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2400" 
            alt="MDM Premium Marble" 
            className="w-full h-full object-cover scale-110 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
            Pakistan’s <span className="gold-text">Legacy</span> in <br className="hidden md:block" /> Natural Stone
          </h1>
          <p className="text-xl md:text-2xl text-stone-300 mb-10 max-w-2xl leading-relaxed">
            Leading the marble industry through direct mine ownership. We provide the world with Pakistan's most exquisite minerals.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <Link 
              to="/collections" 
              className="gold-bg text-stone-900 px-12 py-5 font-bold uppercase tracking-widest text-sm hover:bg-white transition-all transform hover:-translate-y-1 shadow-2xl text-center"
            >
              Explore Collections
            </Link>
            <Link 
              to="/about" 
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-12 py-5 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-stone-900 transition-all transform hover:-translate-y-1 text-center"
            >
              Our Heritage
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-20 left-4 sm:left-8 lg:left-24 hidden md:flex items-center space-x-12 border-t border-white/20 pt-8">
          {STATS.slice(0, 3).map((stat) => (
            <div key={stat.label}>
              <span className="block text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-[10px] uppercase tracking-widest text-stone-400">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Collection Mockup/Preview */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="gold-text uppercase tracking-widest text-xs font-bold mb-4 block">Curated Stones</span>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">Exquisite Foundations</h2>
              <p className="text-stone-500 text-lg">A brief preview of our most sought-after quarry excavations.</p>
            </div>
            <Link to="/collections" className="text-sm font-bold uppercase tracking-widest border-b-2 border-gold pb-1 hover:text-gold transition-colors">
              View All 18+ Collections
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 3).map((product, idx) => (
              <div key={product.id} className={`group relative overflow-hidden bg-white shadow-xl ${idx === 1 ? 'md:-translate-y-8' : ''}`}>
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8 text-white">
                  <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                  <p className="text-sm text-stone-300 mb-6">{product.description}</p>
                  <Link to="/collections" className="gold-text font-bold uppercase tracking-widest text-xs">Learn More &rarr;</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MDM - Data Driven Feature Grid */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-[#f4f1ea]/30 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="grid grid-cols-1 gap-12">
              {HOME_FEATURES.map((feature) => (
                <div key={feature.id} className="flex space-x-6 group">
                  <div className="w-16 h-16 gold-bg flex-shrink-0 flex items-center justify-center text-stone-900 shadow-lg group-hover:rotate-6 transition-transform">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={feature.icon} />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 uppercase tracking-tight text-stone-900">{feature.title}</h3>
                    <p className="text-stone-500 leading-relaxed text-lg">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-stone-100 shadow-inner overflow-hidden border-[16px] border-white">
                <img 
                  src="https://images.unsplash.com/photo-1628744448839-4706509a2e6f?auto=format&fit=crop&q=80&w=1200" 
                  alt="MDM Quarry Operations" 
                  className="w-full h-full object-cover grayscale opacity-80"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-stone-900 p-10 text-white shadow-2xl max-w-xs">
                <span className="text-5xl font-bold gold-text block mb-2">MDM</span>
                <p className="text-sm uppercase tracking-widest font-medium text-stone-400">Mine ownership means quality control from depth to surface.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section Refined */}
      <section className="py-32 bg-stone-50 border-y border-stone-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <svg className="w-12 h-12 gold-text mx-auto mb-10 opacity-30" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10L14.017 13L11.017 13L11.017 10C11.017 7.23858 13.2556 5 16.017 5H19.017C21.7784 5 24.017 7.23858 24.017 10V15C24.017 18.866 20.883 22 17.017 22H14.017V21ZM0 15V10C0 7.23858 2.23858 5 5 5H8.017C10.7784 5 13.017 7.23858 13.017 10V13L10.017 13L10.017 10C10.017 8.89543 9.12157 8 8.017 8H5.017C4.46472 8 4.017 8.44772 4.017 9V15C4.017 15.5523 4.46472 16 5.017 16H8.017C9.12157 16 10.017 16.8954 10.017 18V21H7.017C3.15101 22 0 18.866 0 15Z" />
          </svg>
          <p className="text-3xl md:text-4xl font-serif italic text-stone-800 leading-[1.4] mb-10">
            "Harnessing the earth's timeless art to define the pinnacle of luxury architecture."
          </p>
          <div className="flex flex-col items-center">
            <div className="w-16 h-px bg-gold mb-4"></div>
            <p className="text-stone-900 font-bold uppercase tracking-[0.3em] text-sm">Mohmand Dada Minerals</p>
            <p className="text-stone-500 text-xs uppercase tracking-widest mt-1">Mining Excellence Since inception</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
