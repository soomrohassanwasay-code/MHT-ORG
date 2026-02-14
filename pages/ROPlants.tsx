
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const ROPlants: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="RO Filtration Plants" breadcrumb="Home > Our Work > RO Plants" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Safe Drinking Water</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Pure Water for a <span className="text-[#f16e22]">Healthier Life.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            Access to water is one thing; access to <strong>safe drinking water</strong> is another. In many urban slums, the available water is contaminated, leading to chronic waterborne diseases.
          </p>
          <p>
            Mustafa Hanif Trust installs high-capacity <strong>Reverse Osmosis (RO) Filtration Plants</strong>. These plants use multi-stage filtration to provide pure drinking water daily.
          </p>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/donate/ro-plants" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-2xl shadow-orange-100">
            Support RO Plants
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ROPlants;
