
import React from 'react';

interface PageHeaderProps {
  title: string;
  breadcrumb: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, breadcrumb }) => {
  return (
    <div className="relative bg-[#1a2e3b] py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src="https://picsum.photos/id/48/1920/400" alt="Pattern" className="w-full h-full object-cover" />
      </div>
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">{title}</h1>
        <div className="flex justify-center items-center space-x-2 text-sm">
           <span className="text-gray-400 font-bold uppercase tracking-widest">Mustafa Hanif Trust</span>
           <span className="text-[#f16e22] mx-2">/</span>
           <span className="text-[#f16e22] font-bold uppercase tracking-widest">{title}</span>
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
