
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const SolarWaterWells: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Solar Water Wells" breadcrumb="Home > Our Work > Solar Wells" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Sustainable Energy</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          High-Impact <span className="text-[#f16e22]">Solar Extraction.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            In parched landscapes, manual extraction is grueling. Mustafa Hanif Trust’s <strong>Solar Water Well</strong> project leverages modern technology to extract clean water using 100% renewable energy.
          </p>
          <p>
            Each solar well provides a continuous, automated flow of water to central distribution points, enabling villagers to collect water with ease and dignity. These wells are deeper and serve much larger populations than traditional hand pumps.
          </p>
        </div>

        <div className="mt-16">
          <Link to="/donate/solar-wells" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-xl shadow-orange-100 inline-block">
            Sponsor a Solar Well
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SolarWaterWells;
