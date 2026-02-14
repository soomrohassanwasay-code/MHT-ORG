
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const HandPumps: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Hand Pump Projects" breadcrumb="Home > Our Work > Hand Pumps" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Local Access</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Community <span className="text-[#f16e22]">Hand Pumps.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            Where groundwater levels are shallow, manual <strong>Hand Pumps</strong> provide the most efficient solution for local clusters. Mustafa Hanif Trust installs high-quality pumps that transform daily life for hundreds of families.
          </p>
          <p>
            A single hand pump can serve multiple households, eliminating the need for expensive water tankers or travel to contaminated sources. These are the most cost-effective way to provide immediate relief to a street or small neighborhood.
          </p>
        </div>

        <div className="mt-16">
          <Link to="/donate/hand-pumps" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-xl shadow-orange-100 inline-block">
            Sponsor a Hand Pump
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HandPumps;
