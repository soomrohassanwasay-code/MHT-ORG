
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import OptimizedImage from '../components/OptimizedImage';

const WaterOverview: React.FC = () => {
  const waterStats = [
    { count: '62+', label: 'Deep Bore Wells' },
    { count: '30+', label: 'Solar Pump Units' },
    { count: '10+', label: 'RO Filtration Plants' },
    { count: '25,000+', label: 'Daily Beneficiaries' },
  ];

  const projectTypes = [
    {
      title: 'Solar & Manual Wells',
      subtitle: 'Remote Area Extraction',
      description: 'Bringing life-saving water to arid regions where groundwater is deep. Our solar-powered systems provide automated, high-volume extraction for entire villages.',
      features: ['100% Renewable Energy', 'Automated Storage Tanks', 'Community Distribution Taps', 'Maintenance Included'],
      image: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&q=80&w=1200',
      links: [
        { label: 'Water Wells', path: '/projects/water-wells' },
        { label: 'Solar Wells', path: '/projects/solar-wells' },
        { label: 'Hand Pumps', path: '/projects/hand-pumps' }
      ]
    },
    {
      title: 'RO Filtration Plants',
      subtitle: 'Urban & Slum Purity',
      description: 'Eliminating waterborne diseases in urban settings through multi-stage Reverse Osmosis filtration. Providing pure, chilled drinking water daily.',
      features: ['UV & Carbon Filtration', 'Industrial RO Membranes', '24/7 Power Backup', 'Regular Lab Testing'],
      image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1200',
      links: [
        { label: 'RO Plant Details', path: '/projects/ro-plants' }
      ]
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Water Projects" breadcrumb="Home > Our Work > Water" />

      {/* Intro Section */}
      <section className="py-20 max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Quenching Thirst</h2>
        <h3 className="text-4xl md:text-6xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Clean Water: The <span className="text-[#f16e22]">Source of Life.</span>
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
          In many parts of Pakistan, families travel miles for a single bucket of contaminated water. Mustafa Hanif Trust is dedicated to ending this crisis through a combination of deep-bore technology, solar energy, and industrial filtration.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {waterStats.map((stat, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-2xl border-b-4 border-[#f16e22] shadow-sm">
              <p className="text-3xl font-black text-[#1a2e3b] mb-1 tracking-tighter">{stat.count}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Categories */}
      <section className="py-12 space-y-32 mb-24">
        {projectTypes.map((type, idx) => (
          <div key={idx} className={`max-w-7xl mx-auto px-4 flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16`}>
            <div className="lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-gray-50 rounded-[3rem] -z-10 transform -rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <OptimizedImage 
                src={type.image} 
                alt={type.title} 
                className="rounded-[2.5rem] shadow-2xl border-8 border-white group-hover:scale-[1.01] transition-transform duration-700"
              />
              <div className={`absolute bottom-8 ${idx % 2 === 0 ? '-right-8' : '-left-8'} bg-[#f16e22] text-white p-6 rounded-2xl shadow-2xl border-b-4 border-[#1a2e3b] hidden md:block`}>
                 <i className="fa-solid fa-droplet text-3xl"></i>
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <div>
                <h4 className="text-[#f16e22] font-black uppercase tracking-widest text-xs mb-3">{type.subtitle}</h4>
                <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] leading-tight">{type.title}</h3>
              </div>
              <p className="text-gray-500 text-lg leading-relaxed">
                {type.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {type.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                      <i className="fas fa-check text-[#f16e22] text-[8px]"></i>
                    </div>
                    <span className="text-gray-700 font-bold text-xs">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 pt-4">
                {type.links.map((link, lidx) => (
                  <Link 
                    key={lidx} 
                    to={link.path} 
                    className="bg-[#1a2e3b] text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#f16e22] transition-all shadow-lg"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Global CTA */}
      <section className="bg-[#1a2e3b] py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">Your Sadaqah Can Quench a Community's Thirst</h2>
          <p className="text-gray-400 text-lg mb-12">Building a water project is a form of Sadaqah Jariyah—a continuous charity that provides reward as long as people use it.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/donate/water-wells" className="bg-[#f16e22] text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-2xl">
              Sponsor a Project
            </Link>
            <Link to="/contact" className="bg-transparent border-2 border-white text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white hover:text-[#1a2e3b] transition-all">
              Inquire Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WaterOverview;
