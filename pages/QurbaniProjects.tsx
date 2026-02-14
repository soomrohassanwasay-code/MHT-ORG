
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import VideoGallery from '../components/VideoGallery';
import { fetchProjectVideos } from '../services/imageService';

const QurbaniProjects: React.FC = () => {
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    fetchProjectVideos('qurbani').then(setVideos);
  }, []);

  const briefingStats = [
    { label: 'Meat Distributed (kg)', count: '12,500+' },
    { label: 'Families Reached', count: '4,500+' },
    { label: 'Animals Managed', count: '150+' },
    { label: 'Distribution Points', count: '25 Locations' },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Ijtimai Qurbani" breadcrumb="Home > Our Work > Qurbani" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Collective Sacrifice</h2>
        <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Ijtimai / Collective <span className="text-[#f16e22]">Qurbani.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            The Ijtimai / Collective Qurbani is a community-driven initiative that brings together individuals from various backgrounds to participate in a collective act of sacrifice during the auspicious occasion of Eid-ul-Adha. It provides a unique opportunity for people to contribute towards a larger cause by pooling their resources and conducting a joint Qurbani, or animal sacrifice, with the intention of distributing the meat among the less fortunate members of society.
          </p>
          <p>
            This collective effort promotes unity, compassion, and the spirit of giving, as it enables a larger number of people to benefit from the blessings of this sacred tradition. Through the Ijtimai Collective Qurbani, individuals come together to make a meaningful impact, ensuring that the joyous celebration of Eid reaches those in need and fostering a sense of community solidarity.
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
        
        <div className="mt-16 flex justify-center">
          <Link to="/donate/qurbani" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-xl">
            Participate Now
          </Link>
        </div>
      </section>

      <VideoGallery videos={videos} />
    </div>
  );
};

export default QurbaniProjects;
