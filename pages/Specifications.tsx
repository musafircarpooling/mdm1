
import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { TECHNICAL_SPECS, PROJECTS } from '../constants';

const Specifications: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Technical Specs Table */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader 
            title="Technical Standards" 
            subtitle="MDM stones undergo rigorous testing to meet international ASTM benchmarks, ensuring safety and longevity in architectural applications." 
          />
          
          <div className="mt-12 overflow-x-auto">
            <table className="min-w-full divide-y divide-stone-200 border border-stone-200">
              <thead className="bg-stone-50">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-stone-900 uppercase tracking-widest">Property Tested</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-stone-900 uppercase tracking-widest">Standard Method</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-stone-900 uppercase tracking-widest">MDM Achievement</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-stone-100">
                {TECHNICAL_SPECS.map((spec, idx) => (
                  <tr key={idx} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-stone-900">{spec.property}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-stone-500 font-mono">{spec.standard}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold gold-text">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 p-4 bg-stone-50 border-l-4 border-gold text-xs text-stone-500 leading-relaxed">
            * Note: Values represent typical data for MDM premium collection. Individual quarry variations may apply. 
            Full laboratory reports available upon contract confirmation.
          </div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="py-24 marble-texture bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Prestigious Global Projects" centered />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PROJECTS.map((project) => (
              <div key={project.id} className="border border-stone-200 p-8 flex flex-col justify-center items-center text-center bg-[#FAF9F6] hover:bg-white transition-all hover:scale-[1.02] hover:shadow-xl group">
                <span className="text-[10px] uppercase tracking-[0.4em] gold-text mb-4 block opacity-50">Featured Build</span>
                <h4 className="text-xl font-bold text-stone-900 mb-2 uppercase tracking-tight">{project.location}</h4>
                <div className="w-8 h-px bg-stone-200 my-4 group-hover:w-16 transition-all duration-500"></div>
                <p className="text-stone-500 italic text-sm">{project.stone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Specifications;
