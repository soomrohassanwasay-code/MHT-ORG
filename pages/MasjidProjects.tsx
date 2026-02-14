
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const MasjidProjects: React.FC = () => {
  const briefingStats = [
    { label: 'Masjids Constructed', count: '12+' },
    { label: 'Renovated & Restored', count: '45+' },
    { label: 'Solar Power Units', count: '30+' },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Masjid Projects" breadcrumb="Home > Our Work > Masjid" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Houses of Allah</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Preserving Spiritual <span className="text-[#f16e22]">Sanctuaries.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            A Masjid is more than just a place for prayer; it is the heart of the community, a center for education, and a sanctuary for the soul. Mustafa Hanif Trust is deeply committed to ensuring that every community has a dignified space for worship. We specialize in the <strong>complete construction</strong> of new Masjids in remote areas and the <strong>reconstruction</strong> of those damaged by age or climate.
          </p>
          <p>
            Our work doesn't stop at the structure. We focus on <strong>Masjid Essentials</strong>—providing high-quality prayer mats, energy-efficient fans, modern sound systems, and sustainable water filtration for Wudu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {briefingStats.map((stat, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-2xl border-b-4 border-[#f16e22]">
              <p className="text-3xl font-black text-[#1a2e3b] mb-1">{stat.count}</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/donate/masjid" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-2xl shadow-orange-100">
            Sponsor a Masjid
          </Link>
        </div>
      </section>
    </div>
  );
};

export default MasjidProjects;
