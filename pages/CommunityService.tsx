
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const CommunityService: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Community Service" breadcrumb="Home > Our Work > Community Service" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Social Support</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          A Comprehensive <span className="text-[#f16e22]">Safety Net.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            Mustafa Hanif Trust believes that true impact is found in versatility. Our <strong>General Social Support</strong> program is designed as a wide umbrella that covers the myriad of challenges faced by our neighbors that often go unnoticed.
          </p>
          <p>
            Rather than treating needs as isolated cases, we provide a unified response. This includes <strong>Essential Relief</strong> such as distributing blankets during harsh winters, <strong>Emergency Cash Assistance</strong> for families facing sudden debt or medical crises, and <strong>Dignified Social Rites</strong>.
          </p>
        </div>
        
        <div className="mt-16 flex justify-center gap-4">
           <Link to="/donate/community" className="bg-[#f16e22] text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest shadow-lg">Support the Fund</Link>
        </div>
      </section>
    </div>
  );
};

export default CommunityService;
