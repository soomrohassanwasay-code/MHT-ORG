
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { NavigationLink } from '../types';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavigationLink[] = [
    { label: 'Home', path: '/' },
    { 
      label: 'Our Work', 
      path: '/projects',
      children: [
        { label: 'Ramadan Relief', path: '/projects/ramadan' },
        { label: 'Ijtimai Qurbani', path: '/projects/qurbani' },
        { label: 'Employment Support', path: '/projects/employment' },
        { label: 'Motorcycle Restoration', path: '/projects/motorcycle' },
        { label: 'Marriage Support', path: '/projects/marriage' },
        { label: 'Masjid Projects', path: '/projects/masjid' },
        { label: 'Community Services', path: '/projects/community' },
        { label: 'Healthcare Support', path: '/projects/healthcare' },
        { 
          label: 'Water Projects', 
          path: '/projects/water-overview',
          children: [
            { label: 'Overview', path: '/projects/water-overview' },
            { label: 'Water Wells', path: '/projects/water-wells' },
            { label: 'RO Plants', path: '/projects/ro-plants' }
          ]
        },
      ]
    },
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="w-full sticky top-0 z-[120] transition-all duration-300">
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-white py-3 md:py-4 border-b border-gray-50'
      }`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center">
          <Link to="/" className="group shrink-0">
            <Logo className="h-9 sm:h-11 md:h-12 lg:h-14 transition-all duration-300" />
          </Link>

          {/* Navigation - desktop */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4 xl:space-x-8">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group/main">
                <Link 
                  to={link.path} 
                  className={`flex items-center py-2 text-[11px] lg:text-[13px] xl:text-sm font-bold tracking-tight transition-all ${
                    isActive(link.path) 
                      ? 'text-[#f16e22]' 
                      : 'text-[#1a2e3b] hover:text-[#f16e22]'
                  }`}
                >
                  {link.label}
                  {link.children && <i className="fa-solid fa-chevron-down ml-1.5 text-[9px] opacity-60"></i>}
                </Link>
                
                {link.children && (
                  <div className="absolute left-0 mt-0 w-64 bg-white shadow-2xl rounded-b-xl opacity-0 invisible group-hover/main:opacity-100 group-hover/main:visible transition-all duration-300 transform translate-y-4 group-hover/main:translate-y-0 border-t-4 border-[#f16e22] overflow-visible">
                    {link.children.map((child) => (
                      <div key={child.label} className="relative group/sub">
                        <Link 
                          to={child.path}
                          className="flex items-center justify-between px-6 py-3.5 text-sm text-[#1a2e3b] hover:bg-orange-50/50 hover:text-[#f16e22] transition-all border-b border-gray-100 last:border-0 font-bold"
                        >
                          <span>{child.label}</span>
                          {child.children && (
                            <i className="fa-solid fa-chevron-right text-[10px] opacity-60 group-hover/sub:opacity-100 group-hover/sub:translate-x-1 transition-all"></i>
                          )}
                        </Link>
                        {child.children && (
                          <div className="absolute left-full top-0 w-64 bg-white shadow-2xl rounded-xl opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300 transform -translate-x-2 group-hover/sub:translate-x-0 border-l-4 border-[#f16e22] z-50">
                            {child.children.map((subChild) => (
                              <Link
                                key={subChild.label}
                                to={subChild.path}
                                className="block px-6 py-3.5 text-sm text-[#1a2e3b] hover:bg-orange-50/50 hover:text-[#f16e22] transition-colors font-bold border-b border-gray-100 last:border-0"
                              >
                                {subChild.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            <div className="flex items-center ml-2">
              <Link 
                to="/donate" 
                className="bg-[#f16e22] text-white px-5 lg:px-8 py-2.5 rounded-xl font-black text-[10px] lg:text-sm hover:bg-[#d65d1b] transition-all shadow-xl shadow-orange-100 hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-widest"
              >
                Donate
              </Link>
            </div>
          </div>

          {/* Simple Mobile View - No off-canvas drawer to prevent side scrolling */}
          <div className="md:hidden flex items-center">
             <Link 
              to="/donate" 
              className="bg-[#f16e22] text-white px-6 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-widest shadow-lg active:scale-95 transition-transform"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
