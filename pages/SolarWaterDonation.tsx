
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';

const SolarWaterDonation: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const bankDetails = [
    { label: 'Bank Name', value: 'Bank Islami Pakistan Limited' },
    { label: 'IBAN Number', value: 'PK26BKIP0113200321580001', copyable: true },
    { label: 'Account Number', value: '11320032158-0001', copyable: true },
    { label: 'Account Title', value: 'Mustafa Hanif Trust' },
    { label: 'Branch', value: 'II chundigarh Road, Karachi' },
  ];

  const donationTiers = [
    { type: 'Partial Share', icon: 'fas fa-droplet', description: 'Contribute a portion towards the construction and maintenance of a large solar well.' },
    { type: 'Full Solar Well', icon: 'fas fa-solar-panel', description: 'Sponsor an entire solar-powered extraction system for a whole village.' },
    { type: 'Maintenance Fund', icon: 'fas fa-wrench', description: 'Supports regular servicing and battery replacements for active solar wells.' },
  ];

  const BankTable = ({ title, details, themeColor }: { title: string, details: any[], themeColor: string }) => (
    <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full transform hover:scale-[1.01] transition-transform duration-300">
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
      <PageHeader title="Solar Well Giving" breadcrumb="Home > Donate > Solar Water" />
      
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Invest in Longevity</h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b]">Support <span className="text-[#f16e22]">Solar Water</span></h3>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Solar wells provide the highest volume of water and serve the largest population. Your contribution ensures high-tech extraction for remote areas.
          </p>
        </div>

        {/* Impact Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {donationTiers.map((tier, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 text-center hover:border-[#f16e22] transition-all duration-300 group">
              <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-[#f16e22] transition-colors duration-300">
                <i className={`${tier.icon} text-3xl text-[#f16e22] group-hover:text-white transition-colors duration-300`}></i>
              </div>
              <h4 className="text-2xl font-black text-[#1a2e3b] mb-4">{tier.type}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{tier.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mb-12">
          <BankTable title="Booking Account" details={bankDetails} themeColor="#1a2e3b" />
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
                Mention "Solar Water Well" in the transaction description.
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

        <div className="mt-20 bg-[#1a2e3b] p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden text-center">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 -z-0"></div>
           <div className="relative z-10">
              <div className="w-20 h-20 bg-[#f16e22] rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-xl">
                 <i className="fab fa-whatsapp text-4xl text-white"></i>
              </div>
              <h4 className="text-3xl font-black text-white">Confirm Your Support</h4>
              <p className="text-gray-400 mt-4 leading-relaxed text-lg max-w-2xl mx-auto">
                 Once you transfer your donation, please send a screenshot to our WhatsApp for a confirmation receipt and plaque details (for full sponsorships).
              </p>
              <a 
                href="https://wa.me/923008999982" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-10 inline-block bg-[#f16e22] text-white px-12 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#d65d1b] transition-all shadow-lg"
              >
                WhatsApp Confirmation
              </a>
           </div>
        </div>
      </section>
    </div>
  );
};

export default SolarWaterDonation;
