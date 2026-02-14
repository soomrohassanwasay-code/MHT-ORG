
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { getYoutubeThumbnail } from '../utils/youtube';

const ImpactVideos: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    const header = document.getElementById('gallery-headline');
    if (header) {
      header.scrollIntoView({ behavior: 'auto', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [hash]);

  const videos = [
    {
      id: 'relief',
      title: 'Flood Relief Activity - Serving Humanity',
      description: 'A detailed look at our emergency response team distributing grocery packs and clean water in flood-affected districts.',
      youtubeUrl: 'https://www.youtube.com/watch?v=8rYF5xI_7lE',
      category: 'Relief Work'
    },
    {
      id: 'water',
      title: 'Water Well Project Inauguration',
      description: 'Celebration and inauguration of a new solar-powered water well, bringing life-saving water to a remote community in Tharparkar.',
      youtubeUrl: 'https://www.youtube.com/watch?v=y6-8m9p_e9Q',
      category: 'Water Project'
    },
    {
      id: 'food',
      title: 'Subsidized Food & Kitchen Program',
      description: 'Documenting our daily subsidized kitchen activity where thousands of meals are prepared for daily wagers and the needy.',
      youtubeUrl: 'https://www.youtube.com/watch?v=qG6R6C15vC0',
      category: 'Food Security'
    },
    {
      id: 'ramadan',
      title: 'Ramadan Ration Distribution Drive',
      description: 'Our annual Ramadan campaign in action, reaching thousands of families with essential food supplies for the holy month.',
      youtubeUrl: 'https://www.youtube.com/watch?v=y0n6yO_B_Wc',
      category: 'Ramadan Relief'
    },
    {
      id: 'healthcare',
      title: 'Healthcare Support for Elders',
      description: 'Free medical camps providing diagnostic services and life-saving medicines to the elderly who cannot afford treatment.',
      youtubeUrl: 'https://www.youtube.com/watch?v=9_k7B9_v_XQ',
      category: 'Healthcare'
    },
    {
      id: 'education',
      title: 'Empowering Youth through Education',
      description: 'Highlights from our scholarship program helping orphaned and underprivileged students continue their higher education.',
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      category: 'Education'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHeader title="Impact Gallery" breadcrumb="Home > Impact Gallery" />
      
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div id="gallery-headline" className="text-center mb-16 scroll-mt-32">
          <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Activity in Action</h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b]">Watch Our <span className="text-[#f16e22]">Impact</span></h3>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Directly from the field: Witness how your donations are transforming lives across Pakistan through our various welfare initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((video) => (
            <div 
              key={video.id} 
              id={video.id} 
              className={`bg-white rounded-[2.5rem] overflow-hidden shadow-lg border-2 transition-all duration-300 flex flex-col h-full group ${
                hash === `#${video.id}` 
                ? 'border-[#f16e22] scale-[1.02] shadow-2xl ring-4 ring-orange-100' 
                : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              {/* THUMBNAIL CLICK TO REDIRECT */}
              <a 
                href={video.youtubeUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="aspect-video relative overflow-hidden bg-black block"
              >
                <img 
                  src={getYoutubeThumbnail(video.youtubeUrl)} 
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
              </a>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <span className="bg-[#f16e22] text-white text-[10px] font-black px-4 py-1.5 rounded-lg uppercase tracking-widest shadow-sm">
                    {video.category}
                  </span>
                  <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                    <i className="fa-regular fa-calendar-days mr-1.5"></i> 2024-25
                  </span>
                </div>
                <h4 className="text-xl font-bold text-[#1a2e3b] mb-3 leading-tight group-hover:text-[#f16e22] transition-colors">
                  {video.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#1a2e3b] py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Stay Updated with Our Work</h2>
          <p className="text-gray-400 text-lg mb-10">Subscribe to our YouTube channel to see real-time updates of our projects and how we are serving humanity.</p>
          <a 
            href="https://www.youtube.com/@MustafaHanifTrust" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-[#f16e22] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#d65d1b] transition-all inline-flex items-center"
          >
            <i className="fa-brands fa-youtube mr-3 text-2xl"></i> Subscribe to Our Channel
          </a>
        </div>
      </section>
    </div>
  );
};

export default ImpactVideos;
