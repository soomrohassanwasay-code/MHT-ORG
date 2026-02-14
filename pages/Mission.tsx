
import React from 'react';
import PageHeader from '../components/PageHeader';

const Mission: React.FC = () => {
  return (
    <div>
      <PageHeader title="Our Mission" breadcrumb="Home > Our Mission" />
      
      <section className="py-24 max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
           <i className="fas fa-quote-left text-6xl text-orange-100 mb-8 block"></i>
           <h2 className="text-4xl md:text-5xl font-black text-[#1a2e3b] leading-tight italic">
            "We envision a Society where Less privilege people gets Good Education, Health care and other basic necessities of Life."
           </h2>
           <div className="mt-12 flex flex-col items-center">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" 
                alt="Mustafa Hanif" 
                className="w-24 h-24 rounded-full border-4 border-white shadow-2xl mb-4 object-cover" 
              />
              <p className="font-bold text-[#f16e22] text-xl">Mustafa Hanif</p>
              <p className="text-gray-400 uppercase tracking-widest text-[10px] font-bold">Founder & Chairman</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-24">
           <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-[5rem] -mr-12 -mt-12 transition-all group-hover:bg-[#f16e22]"></div>
              <h3 className="text-3xl font-black text-[#1a2e3b] mb-6 flex items-center relative z-10">
                 <span className="w-12 h-12 bg-[#f16e22] text-white rounded-xl flex items-center justify-center mr-4 text-xl shadow-lg">1</span>
                 Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg relative z-10">
                 To empower the underserved communities of Pakistan by providing immediate relief during crises and implementing sustainable solutions for long-term health, education, and economic stability.
              </p>
           </div>
           <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-[5rem] -mr-12 -mt-12 transition-all group-hover:bg-[#f16e22]"></div>
              <h3 className="text-3xl font-black text-[#1a2e3b] mb-6 flex items-center relative z-10">
                 <span className="w-12 h-12 bg-[#f16e22] text-white rounded-xl flex items-center justify-center mr-4 text-xl shadow-lg">2</span>
                 Our Strategy
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg relative z-10">
                 We focus on grassroots mobilization, transparency in funding, and direct community involvement to ensure our projects meet the actual needs of the people we serve.
              </p>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Mission;
