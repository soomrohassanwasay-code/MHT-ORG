
import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import OptimizedImage from '../components/OptimizedImage';

const Projects: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [hash]);

  const allProjects = [
    {
      id: 'ramadan',
      title: 'Ramadan Relief',
      description: 'Our flagship annual campaign providing essential nourishment to over 15,000 families across Pakistan during the holy month.',
      features: ['Monthly Ration Distribution', 'Subsidized Bachat Markets', 'Daily Iftar Kitchens', 'Fitrana & Eid Gifts'],
      img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-moon',
      path: '/projects/ramadan'
    },
    {
      id: 'qurbani',
      title: 'Ijtimai Qurbani',
      description: 'Organizing collective sacrificial services ensuring that protein-rich meat reaches thousands of underprivileged households on Eid-ul-Adha.',
      features: ['Shariah Compliant Process', 'Hygienic Meat Processing', 'Cold-Chain Logistics', 'Verified Distribution'],
      img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-cow',
      path: '/projects/qurbani'
    },
    {
      id: 'employment',
      title: 'Employment Support (Rozgar)',
      description: 'Breaking the cycle of poverty by providing youth and breadwinners with toolkits, training, and micro-grants for self-reliance.',
      features: ['Technical Toolkits', 'Sewing Machines', 'Pushcart Micro-Business', 'Vocational Training'],
      img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-briefcase',
      path: '/projects/employment'
    },
    {
      id: 'motorcycle',
      title: 'Motorcycle Restoration',
      description: 'Providing free mechanical restoration and tires for delivery riders and daily wagers to ensure safe livelihood.',
      features: ['Free Engine Tuning', 'New Tire Sets', 'Mechanical Overhaul', 'Rider Safety Kits'],
      img: 'https://images.unsplash.com/photo-1449495169669-7b118f960237?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-motorcycle',
      path: '/projects/motorcycle'
    },
    {
      id: 'marriage',
      title: 'Marriage Support',
      description: 'Easing the financial burden of underprivileged families by providing household starter kits and support for dignified weddings.',
      features: ['Household Starter Kits', 'Ceremony Grants', 'Logistic Support', 'Nikah with Dignity'],
      img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-heart',
      path: '/projects/marriage'
    },
    {
      id: 'masjid',
      title: 'Masjid Projects',
      description: 'Constructing and renovating spiritual sanctuaries that serve as centers for prayer, education, and community gathering.',
      features: ['Complete Construction', 'Structural Renovations', 'Solarization Units', 'Wudu Filtration Systems'],
      img: 'https://images.unsplash.com/photo-1542668595-fa9394e5b686?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-mosque',
      path: '/projects/masjid'
    },
    {
      id: 'community',
      title: 'Community Services',
      description: 'A comprehensive safety net providing winter relief, emergency cash assistance, and social support to neighborhoods in crisis.',
      features: ['Winter Blanket Drives', 'Emergency Medical Cash', 'Social Welfare Rites', 'Daily Public Services'],
      img: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-people-group',
      path: '/projects/community'
    },
    {
      id: 'healthcare',
      title: 'Healthcare Support',
      description: 'Bridging the gap to life-saving care through monthly medicine supplies and free diagnostic camps for the elderly.',
      features: ['Monthly Patient Meds', 'Operation Grants', 'Medical Camps', 'Elderly Care'],
      img: 'https://images.unsplash.com/photo-1505751172177-51bd16a9ad7d?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-heartbeat',
      path: '/projects/healthcare'
    },
    {
      id: 'water',
      title: 'Water Projects',
      description: 'Access to pure water through deep-bore wells and RO filtration plants in remote and urban-slum areas.',
      features: ['Solar Water Wells', 'RO Filtration Plants', 'Community Hand Pumps', 'Pure Drinking Water'],
      img: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=1200',
      icon: 'fas fa-faucet',
      path: '/projects/water-wells'
    }
  ];

  return (
    <div className="bg-white">
      <PageHeader title="Our Work" breadcrumb="Home > Our Work" />
      
      <section className="py-24 max-w-5xl mx-auto px-4 space-y-32">
        {allProjects.map((section) => (
          <div key={section.id} id={section.id} className="text-center scroll-mt-24 space-y-10">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm">{section.title} Programs</h2>
              <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] leading-tight">{section.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{section.description}</p>
            </div>
            
            <div className="relative group max-w-4xl mx-auto">
              <OptimizedImage 
                src={section.img} 
                alt={section.title} 
                aspectRatio="video"
                className="w-full rounded-[2rem] shadow-2xl transition-all duration-700"
              />
              <div className="absolute bottom-6 right-6 bg-[#1a2e3b] text-white w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shadow-2xl flex items-center justify-center z-20 border-b-4 border-[#f16e22] group-hover:scale-110 transition-transform">
                <i className={`${section.icon} text-xl sm:text-2xl text-[#f16e22]`}></i>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 text-left max-w-4xl mx-auto">
              {section.features.map((feature, fidx) => (
                <div key={fidx} className="bg-gray-50 p-5 rounded-2xl flex items-center gap-4 border border-transparent hover:border-orange-100 transition-all">
                  <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0 text-[#f16e22]">
                    <i className="fas fa-check text-[10px]"></i>
                  </div>
                  <span className="text-[#1a2e3b] font-bold text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link to={section.path} className="w-full sm:w-auto bg-[#1a2e3b] text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#2c4b61] transition-all">
                Project Details
              </Link>
              <Link to="/donate" className="w-full sm:w-auto bg-[#f16e22] text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-xl shadow-orange-100">
                Donate Now
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* Trust Stats Bar */}
      <section className="bg-[#1a2e3b] py-16">
         <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
               {[
                 { count: '62+', label: 'Water Wells' },
                 { count: '15k+', label: 'Ramadan Relief' },
                 { count: '1000+', label: 'Wedding Kits' },
                 { count: '100%', label: 'Transparency' },
               ].map((stat, idx) => (
                 <div key={idx} className="space-y-1">
                    <p className="text-4xl font-black text-[#f16e22] tracking-tighter">{stat.count}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">{stat.label}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
};

export default Projects;
