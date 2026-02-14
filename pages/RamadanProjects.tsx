
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import VideoGallery from '../components/VideoGallery';
import { fetchProjectVideos } from '../services/imageService';

const RamadanProjects: React.FC = () => {
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    fetchProjectVideos('ramadan').then(setVideos);
  }, []);

  const briefingStats = [
    { label: 'Families Supported', count: '15,000+' },
    { label: 'Meals Served', count: '50,000+' },
    { label: 'Ration Bags Distributed', count: '8,000+' },
    { label: 'Subsidized Markets', count: '12 Locations' },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Ramadan Impact" breadcrumb="Home > Our Work > Ramadan" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Our Annual Mission</h2>
        <h3 className="text-4xl md:text-6xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Spreading Hope During the <span className="text-[#f16e22]">Holy Month</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            Ramadan is the cornerstone of our annual welfare activity. At Mustafa Hanif Trust, we believe that no family should have to worry about their next meal while observing their fast. Our Ramadan Relief Program is designed to provide comprehensive support to underprivileged communities across Pakistan.
          </p>
          <p>
            From our <strong>Doorstep Ration Program</strong> that delivers essential monthly supplies to elderly and disabled-led households, to our <strong>Subsidized Bachat Markets</strong> that provide fresh produce at significantly reduced costs, we strive for efficiency and dignity in every initiative.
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

        <div className="mt-16">
          <Link to="/donate/ramadan" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-xl shadow-orange-100 inline-block">
            Donate to Ramadan Relief
          </Link>
        </div>
      </section>

      <VideoGallery 
        videos={videos} 
        title="Ramadan Activity Gallery" 
        subtitle="Impact of your generous donations" 
      />
    </div>
  );
};

export default RamadanProjects;
