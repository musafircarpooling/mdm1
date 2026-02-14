
import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { PRODUCTS } from '../constants';

const Collections: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Premium Collections" 
            subtitle="Explore our curated selection of high-grade natural stones, excavated directly from our nationwide quarries." 
          />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="group flex flex-col bg-white overflow-hidden border border-stone-200 hover:shadow-2xl transition-all">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-stone-900 mb-2">{product.name}</h3>
                  <p className="text-stone-500 text-sm italic mb-4">{product.description}</p>
                  
                  <div className="space-y-4 mt-auto">
                    <div className="bg-stone-50 p-3">
                      <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">Export Standard Size</p>
                      <p className="text-sm font-medium text-stone-700">{product.exportSize}</p>
                    </div>
                    
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-2">Available Cut Sizes</p>
                      <div className="flex flex-wrap gap-2">
                        {product.cutSizes.map((size) => (
                          <span key={size} className="text-[10px] border border-stone-200 px-2 py-1 text-stone-600 bg-stone-50">
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="bg-stone-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Endless Applications" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <p className="text-stone-400 text-lg leading-relaxed">
                MDM marble is engineered by nature to withstand the test of time while adding aesthetic grandeur to any space. Our collections are utilized across diverse industries:
              </p>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Premium Flooring", "Luxury Wall Cladding", "Kitchen Countertops", 
                  "Bathroom Vanities", "Staircases & Skirting", "Pool Surrounds",
                  "Exterior Facades", "Landscape Design"
                ].map((item) => (
                  <li key={item} className="flex items-center space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full gold-bg"></span>
                    <span className="text-sm uppercase tracking-widest">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="p-6 border border-stone-800 hover:border-gold transition-colors">
                  <h4 className="gold-text font-bold mb-2 uppercase tracking-tight">Residential</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">Elegant villas and luxury high-rise apartments.</p>
                </div>
                <div className="p-6 border border-stone-800 hover:border-gold transition-colors">
                  <h4 className="gold-text font-bold mb-2 uppercase tracking-tight">Commercial</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">Office complexes and modern retail spaces.</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="p-6 border border-stone-800 hover:border-gold transition-colors">
                  <h4 className="gold-text font-bold mb-2 uppercase tracking-tight">Industrial</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">Durable solutions for heavy-duty environments.</p>
                </div>
                <div className="p-6 border border-stone-800 hover:border-gold transition-colors">
                  <h4 className="gold-text font-bold mb-2 uppercase tracking-tight">Heavy Commercial</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">Hotels, airports, and public institutions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collections;
