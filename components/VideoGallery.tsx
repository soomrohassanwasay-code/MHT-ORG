
import React from 'react';
import { getYoutubeThumbnail } from '../utils/youtube';

interface ProjectVideo {
  id: number;
  title: string;
  description: string;
  youtube_url: string;
  project_slug: string;
}

interface VideoGalleryProps {
  videos: ProjectVideo[];
  title?: string;
  subtitle?: string;
}

const VideoGallery: React.FC<VideoGalleryProps> = ({ videos, title = "Impact Gallery", subtitle = "Watch our work in action" }) => {
  if (!videos || videos.length === 0) return null;

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">{subtitle}</h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b]">{title}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {videos.map((video) => (
            <div key={video.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all group flex flex-col h-full">
              {/* THUMBNAIL & REDIRECT LOGIC */}
              <a 
                href={video.youtube_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative aspect-video bg-black overflow-hidden block"
              >
                <img 
                  src={getYoutubeThumbnail(video.youtube_url)} 
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800';
                  }}
                />
                {/* WATCH ON YOUTUBE INDICATOR */}
                <div className="absolute bottom-4 right-4 bg-black/70 text-white text-[9px] font-black px-2 py-1 rounded backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  OPEN ON YOUTUBE
                </div>
              </a>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-[#f16e22] text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest shadow-sm">
                    {video.project_slug}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-[#1a2e3b] mb-3 leading-tight group-hover:text-[#f16e22] transition-colors">
                  {video.title}
                </h4>
                {video.description && (
                  <p className="text-gray-500 text-sm leading-relaxed flex-grow line-clamp-3">
                    {video.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
