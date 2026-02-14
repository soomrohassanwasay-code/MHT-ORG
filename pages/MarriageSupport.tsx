
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const MarriageSupport: React.FC = () => {
  const briefingStats = [
    { label: 'Weddings Assisted', count: '350+' },
    { label: 'Gift Packs Provided', count: '1,000+' },
    { label: 'Families Supported', count: '2,800+' },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Marriage Support" breadcrumb="Home > Our Work > Marriage Support" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Nikah with Dignity</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Assisting Families in <span className="text-[#f16e22]">Wedding Rites.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            In many underprivileged communities, the financial burden of a wedding can lead to severe debt or social hardship for families. Mustafa Hanif Trust’s Marriage Support Program is designed to ease this burden, ensuring that daughters from less-privileged backgrounds can start their new lives with dignity and essential resources.
          </p>
          <p>
            We provide <strong>Household Starter Kits</strong> (containing essential furniture, kitchenware, and clothing), <strong>Ceremony Grants</strong>, and <strong>Logistical Support</strong> for the Nikah ceremony. Our mission is to promote the Sunnah of simplified marriage while providing a helping hand to those who need it most.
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
          <Link to="/donate/marriage" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-2xl shadow-orange-100">
            Support a Wedding
          </Link>
        </div>
      </section>
    </div>
  );
};

export default MarriageSupport;
