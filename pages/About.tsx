
import React from 'react';
import SectionHeader from '../components/SectionHeader';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      {/* Company Profile */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader 
                title="Pioneers in Mining" 
                subtitle="Mohmand Dada Minerals (MDM) stands as Pakistan's leading marble brand, a legacy forged through generations of mineral expertise." 
              />
              <div className="space-y-6 text-stone-600 leading-relaxed">
                <p>
                  As a second-generation enterprise, we have transitioned from traditional extraction to being at the forefront of mechanized mining in the region. Our nationwide network of quarries ensures that we possess one of the most diverse stone portfolios in South Asia.
                </p>
                <p>
                  Innovation is our cornerstone. By introducing modern processing facilities and sustainable mining practices, MDM has redefined the industry standards for Pakistan's mineral sector. Our global footprint spans multiple continents, serving high-end developers and architects with uncompromising quality.
                </p>
                <div className="grid grid-cols-2 gap-8 py-8 border-t border-stone-200">
                  <div>
                    <span className="block text-4xl font-bold gold-text">25+</span>
                    <span className="text-xs uppercase tracking-widest text-stone-500">Years of Legacy</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-bold gold-text">12+</span>
                    <span className="text-xs uppercase tracking-widest text-stone-500">Global Markets</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-stone-100 overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1590374581105-060413009943?auto=format&fit=crop&q=80&w=1000" 
                  alt="Marble Quarry Mining" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 hidden xl:block w-64 h-64 border-8 border-gold z-[-1]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose MDM */}
      <section className="bg-stone-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Why Choose MDM" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Direct Mine Ownership",
                desc: "Complete control over quality assurance from extraction to delivery.",
                icon: "M13 10V3L4 14h7v7l9-11h-7z"
              },
              {
                title: "Consistent Supply",
                desc: "High-volume capability ensuring uninterrupted supply for massive projects.",
                icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
              },
              {
                title: "Competitive Pricing",
                desc: "Removing the middleman gives our clients a strategic supply chain advantage.",
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              },
              {
                title: "One-Stop Solution",
                desc: "Comprehensive services from stone selection to professional installation.",
                icon: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded shadow-sm border-b-4 border-gold h-full">
                <div className="w-10 h-10 mb-6 gold-text">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-3 uppercase tracking-tight">{item.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
