
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import OptimizedImage from '../components/OptimizedImage';

const MotorcycleRestoration: React.FC = () => {
  const briefingStats = [
    { label: 'Bikes Restored', count: '120+' },
    { label: 'Riders Empowered', count: '120+' },
    { label: 'Average Saving/Bike', count: 'PKR 15k+' },
    { label: 'Service Centers', count: '3 Sites' },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader title="Motorcycle Restoration" breadcrumb="Home > Our Work > Motorcycle Service" />

      <section className="py-24 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-sm mb-6">Ride with Dignity</h2>
        <h3 className="text-4xl md:text-6xl font-black text-[#1a2e3b] mb-10 leading-tight">
          Free Mechanical <span className="text-[#f16e22]">Restoration.</span>
        </h3>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
          <p>
            For many daily wagers, delivery riders, and low-income earners in Pakistan, their motorcycle is more than just a vehicle—it's their primary source of income. However, the rising costs of spare parts and mechanical labor often lead to bikes falling into disrepair, directly impacting their ability to earn.
          </p>
          <p>
            Mustafa Hanif Trust is proud to launch the <strong>Ride with Dignity</strong> program. We provide 100% free motorcycle restoration services, including engine overhauling, tire replacements, wiring fixes, and aesthetic detailing. Our goal is to ensure that every hard-working citizen can continue their journey safely and reliably.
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

        <div className="mt-16 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link to="/donate/motorcycle" className="bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-xl shadow-orange-100 inline-block">
            Fund a Restoration
          </Link>
          <Link to="/request-assistance" className="bg-[#1a2e3b] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#2c4b61] transition-all inline-block">
            Apply for Service
          </Link>
        </div>
      </section>

      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Before & After</h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b]">Visualizing the <span className="text-[#f16e22]">Change</span></h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl group">
                 <OptimizedImage 
                   src="https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800" 
                   alt="Old Bike" 
                   className="grayscale opacity-60"
                 />
                 <div className="absolute top-8 left-8 bg-black/50 text-white px-4 py-1 rounded-full font-black text-[10px] uppercase">Condition: Poor</div>
              </div>
              <p className="text-center font-bold text-gray-400 uppercase tracking-widest text-xs">A typical delivery bike before intervention</p>
            </div>
            <div className="space-y-6">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-[#f16e22]">
                 <OptimizedImage 
                   src="https://images.unsplash.com/photo-1449495169669-7b118f960237?auto=format&fit=crop&q=80&w=800" 
                   alt="Restored Bike" 
                 />
                 <div className="absolute top-8 left-8 bg-[#f16e22] text-white px-4 py-1 rounded-full font-black text-[10px] uppercase">Condition: Restored</div>
              </div>
              <p className="text-center font-bold text-[#f16e22] uppercase tracking-widest text-xs">Ready for the road with new tires and tuned engine</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MotorcycleRestoration;
