
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import VideoGallery from '../components/VideoGallery';
import { fetchProjectVideos } from '../services/imageService';

const EmploymentSupport: React.FC = () => {
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    fetchProjectVideos('employment').then(setVideos);
  }, []);

  const briefingStats = [
    { label: 'Families Made Self-Reliant', count: '1,200+' },
    { label: 'Toolkits Provided', count: '850+' },
    { label: 'Youth Vocational Training', count: '3,000+' },
    { label: 'Micro-Businesses Funded', count: '150+' },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Employment Support" breadcrumb="Home > Our Work > Employment" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Rozgar Program</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Empowering Lives Through <span className="text-[#f16e22]">Self-Reliance.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            At Mustafa Hanif Trust, we believe in giving a "hand up," not just a "hand out." Our Employment Support Program (Rozgar Program) is dedicated to breaking the cycle of poverty by empowering unemployed youth and breadwinners with the skills and resources they need to become economically independent.
          </p>
          <p>
            We focus on three main pillars: <strong>Technical Training</strong>, <strong>Asset Provision</strong> (such as sewing machines, toolkits, or pushcarts), and <strong>Micro-Financing</strong> for small ventures. By providing the means to earn a dignified livelihood, we foster a sense of pride and ensure long-term stability for entire families.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {briefingStats.map((stat, idx) => (
            <div key={idx} className="bg-gray-50 p-6 rounded-2xl border-b-4 border-[#f16e22]">
              <p className="text-2xl font-black text-[#1a2e3b] mb-1">{stat.count}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-6">
          <Link to="/donate/employment" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-2xl shadow-orange-100">
            Donate to Rozgar
          </Link>
        </div>
      </section>

      <VideoGallery 
        videos={videos} 
        title="Rozgar Success Stories" 
        subtitle="Voices of empowered breadwinners" 
      />
    </div>
  );
};

export default EmploymentSupport;
