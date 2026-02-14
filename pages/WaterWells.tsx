
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const WaterWells: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Water Well Projects" breadcrumb="Home > Our Work > Water Wells" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Daily Use Solutions</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Solving the Shortage of <span className="text-[#f16e22]">Daily Use Water.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            In many remote regions, the struggle for water isn't just about thirst—it's about survival. Mustafa Hanif Trust’s <strong>Water Well</strong> program targets these areas specifically.
          </p>
          <p>
            We install deep-bore wells equipped with manual or solar extraction systems. This initiative provides a central, reliable hub for entire communities, ensuring hygiene and basic needs are met.
          </p>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/donate/water-wells" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-2xl shadow-orange-100">
            Sponsor a Well
          </Link>
        </div>
      </section>
    </div>
  );
};

export default WaterWells;
