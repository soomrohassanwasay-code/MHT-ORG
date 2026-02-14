
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';

const MasjidDonation: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const primaryAccount = [
    { label: 'Bank Name', value: 'Bank Islami Pakistan Limited' },
    { label: 'IBAN Number', value: 'PK26BKIP0113200321580001', copyable: true },
    { label: 'Account Number', value: '11320032158-0001', copyable: true },
    { label: 'Account Title', value: 'Mustafa Hanif Trust' },
    { label: 'Branch', value: 'II chundigarh Road, Karachi' },
  ];

  const secondaryAccount = [
    { label: 'Bank Name', value: 'United Bank Limited' },
    { label: 'IBAN Number', value: 'PK68UNIL0110005000498604', copyable: true },
    { label: 'Account Number', value: '79035000498604', copyable: true },
    { label: 'Account Title', value: 'Mustafa Hanif Trust' },
    { label: 'Branch', value: 'Kehkashan Clifton' },
  ];

  const donationTiers = [
    { type: 'Masjid Brick Fund', icon: 'fas fa-hammer', description: 'Contribute towards the structural construction or restoration of a rural mosque.' },
    { type: 'Prayer Essentials', icon: 'fas fa-wind', description: 'Fund prayer mats, cooling fans, and high-quality sound systems for the worshippers.' },
    { type: 'Solarization Project', icon: 'fas fa-solar-panel', description: 'Equip a Masjid with solar panels to ensure 24/7 sustainable energy for prayer and light.' },
  ];

  const BankTable = ({ title, details, themeColor }: { title: string, details: any[], themeColor: string }) => (
    <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full transform hover:scale-[1.01] transition-transform">
      <div className={`py-6 px-8 text-center text-white font-black text-2xl uppercase tracking-wider`} style={{ backgroundColor: themeColor }}>
        {title}
      </div>
      <div className="flex-grow">
        {details.map((item, idx) => (
          <div key={idx} className={`flex flex-col sm:flex-row items-start sm:items-center py-5 px-8 border-b border-gray-100 last:border-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
            <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest w-full sm:w-1/3 mb-1 sm:mb-0">
              {item.label}
            </span>
            <div className="w-full sm:w-2/3 flex items-center justify-between">
              <span className="font-bold text-sm sm:text-base break-all text-[#1a2e3b]">
                {item.value}
              </span>
              {item.copyable && (
                <button 
                  onClick={() => copyToClipboard(item.value, `${title}-${item.label}`)}
                  className="ml-3 shrink-0 text-[#f16e22] hover:text-[#d65d1b] transition-colors p-2 rounded-lg hover:bg-orange-50"
                  title="Copy to clipboard"
                >
                  <i className={`fas ${copiedField === `${title}-${item.label}` ? 'fa-check' : 'fa-copy'}`}></i>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHeader title="Masjid Giving" breadcrumb="Home > Donate > Masjid Support" />
      
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">A Reward Forever</h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b]">Invest in <span className="text-[#f16e22]">Jannah</span></h3>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Support the houses of Allah by contributing to their construction, restoration, and modern maintenance.
          </p>
        </div>

        {/* Impact Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {donationTiers.map((tier, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-gray-100 text-center hover:border-[#f16e22] transition-all group">
              <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-[#f16e22] transition-colors">
                <i className={`${tier.icon} text-3xl text-[#f16e22] group-hover:text-white transition-colors`}></i>
              </div>
              <h4 className="text-2xl font-bold text-[#1a2e3b] mb-4">{tier.type}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{tier.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch mb-12">
          <BankTable title="Primary Booking Account" details={primaryAccount} themeColor="#1a2e3b" />
          <BankTable title="Secondary Booking Account" details={secondaryAccount} themeColor="#1a2e3b" />
        </div>

        {/* Important Instructions Section */}
        <div className="mb-20 bg-white rounded-3xl p-8 border-l-8 border-[#f16e22] shadow-sm">
          <h4 className="text-[#1a2e3b] font-black uppercase tracking-widest text-sm mb-6 flex items-center">
            <i className="fas fa-info-circle mr-3 text-[#f16e22]"></i>
            Important Instructions
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-[#f16e22] rounded-full mt-2 mr-4 shrink-0"></div>
              <p className="text-gray-600 font-bold italic leading-relaxed">
                Mention "Masjid Project" or "Masjid Fund" in the transaction description.
              </p>
            </div>
            <div className="flex items-start">
              <div className="w-2 h-2 bg-[#f16e22] rounded-full mt-2 mr-4 shrink-0"></div>
              <p className="text-gray-600 font-bold italic leading-relaxed">
                Kindly WhatsApp your payment confirmation to receive a formal receipt and project updates.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 bg-[#1a2e3b] p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 -z-0"></div>
           <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                 <div className="w-20 h-20 bg-[#f16e22] rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                    <i className="fab fa-whatsapp text-4xl text-white"></i>
                 </div>
                 <h4 className="text-3xl font-black text-white">Confirm Your Donation</h4>
                 <p className="text-gray-400 mt-4 leading-relaxed text-lg">
                    Sharing your receipt allows us to allocate your funds to the specific Masjid project you wish to support and provide you with progress photos.
                 </p>
                 <a 
                   href="https://wa.me/923008999982" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="mt-8 inline-block bg-[#f16e22] text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all"
                 >
                   WhatsApp Confirmation
                 </a>
              </div>
              <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h5 className="font-bold text-[#f16e22] text-lg mb-3">Sadaqah Jariyah</h5>
                    <p className="text-xs text-gray-400 leading-relaxed">Building or maintaining a Masjid provides continuous reward as long as people pray and learn within its walls.</p>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h5 className="font-bold text-[#f16e22] text-lg mb-3">Trust & Transparency</h5>
                    <p className="text-xs text-gray-400 leading-relaxed">We provide full visibility on the progress of construction and renovation drives through regular video updates.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default MasjidDonation;
