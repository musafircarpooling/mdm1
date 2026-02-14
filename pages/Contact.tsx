
import React from 'react';
import SectionHeader from '../components/SectionHeader';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry. An MDM representative will contact you shortly.');
  };

  return (
    <div className="pt-24 pb-20">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionHeader 
                title="Connect with MDM" 
                subtitle="Whether you're an architect, developer, or private client, our team is ready to assist with your stone requirements." 
              />
              
              <div className="space-y-10 mt-12">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 gold-bg flex-shrink-0 flex items-center justify-center">
                    <svg className="w-6 h-6 text-stone-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-2">Corporate Office</h4>
                    <p className="text-stone-600 leading-relaxed">
                      C-46 Chaghi Road<br />
                      Marble City Hub, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 gold-bg flex-shrink-0 flex items-center justify-center">
                    <svg className="w-6 h-6 text-stone-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-stone-900 mb-2">Inquiries</h4>
                    <p className="text-stone-600">info@mdm-minerals.com</p>
                    <p className="text-stone-600">sales@mdm-minerals.com</p>
                  </div>
                </div>

                <div className="aspect-video w-full grayscale mt-8 shadow-inner bg-stone-200 flex items-center justify-center">
                  <span className="text-stone-400 font-bold uppercase tracking-widest text-xs">Interactive Map Placeholder</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 shadow-2xl border-t-8 border-gold">
              <h3 className="text-2xl font-bold mb-8 uppercase tracking-tight">Request a Quotation</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full border-stone-200 border-b focus:border-gold outline-none py-2 text-stone-900 bg-transparent transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full border-stone-200 border-b focus:border-gold outline-none py-2 text-stone-900 bg-transparent transition-colors"
                    placeholder="email@company.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2">Project Type</label>
                  <select className="w-full border-stone-200 border-b focus:border-gold outline-none py-2 text-stone-900 bg-transparent transition-colors">
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Industrial</option>
                    <option>Distribution / Export</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2">Message</label>
                  <textarea 
                    rows={4} 
                    className="w-full border-stone-200 border-b focus:border-gold outline-none py-2 text-stone-900 bg-transparent transition-colors resize-none"
                    placeholder="Tell us about your project requirements..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full gold-bg text-stone-900 font-bold uppercase tracking-widest py-4 mt-4 hover:shadow-lg transition-all"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
