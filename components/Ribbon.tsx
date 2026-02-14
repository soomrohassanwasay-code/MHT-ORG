
import React from 'react';
import { Link } from 'react-router-dom';

const Ribbon: React.FC = () => {
  return (
    <div className="bg-[#f16e22] text-white py-2.5 px-4 text-center relative z-[110] shadow-md hover:bg-[#d65d1b] transition-colors cursor-pointer group">
      <Link to="/request-assistance" className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-bold tracking-wide uppercase">
        <i className="fa-solid fa-hand-holding-heart mr-1"></i>
        <span>Request assistance through our official support form</span>
        <i className="fa-solid fa-chevron-right text-[10px] group-hover:translate-x-1 transition-transform ml-1"></i>
      </Link>
    </div>
  );
};

export default Ribbon;
