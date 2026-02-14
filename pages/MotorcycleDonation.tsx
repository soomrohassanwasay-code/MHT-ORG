
import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { fetchSiteAsset } from '../services/imageService';

const MotorcycleDonation: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [bankData, setBankData] = useState<any[]>([]);

  useEffect(() => {
    const loadBankDetails = async () => {
      const bName = await fetchSiteAsset('bank_motorcycle_name', 'Bank Islami Pakistan Limited');
      const bIban = await fetchSiteAsset('bank_motorcycle_iban', 'PK26BKIP0113200321580001');
      const bAcc = await fetchSiteAsset('bank_motorcycle_acc', '11320032158-0001');
      const bTitle = await fetchSiteAsset('bank_motorcycle_title', 'Mustafa Hanif Trust');
      const bBranch = await fetchSiteAsset('bank_motorcycle_branch', 'II chundigarh Road, Karachi');

      setBankData([
        { label: 'Bank Name', value: bName },
        { label: 'IBAN Number', value: bIban, copyable: true },
        { label: 'Account Number', value: bAcc, copyable: true },
        { label: 'Account Title', value: bTitle },
        { label: 'Branch', value: bBranch },
      ]);
    };

    loadBankDetails();
  }, []);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const impactItems = [
    { type: 'Service & Tuning', price: 'PKR 2,500', icon: 'fas fa-oil-can', description: 'Complete engine tuning, oil change, and filter cleaning for one bike.' },
    { type: 'New Tires Set', price: 'PKR 6,500', icon: 'fas fa-circle-dot', description: 'Replacing worn-out dangerous tires with high-quality new ones.' },
    { type: 'Full Restoration', price: 'PKR 18,000', icon: 'fas fa-motorcycle', description: 'Comprehensive engine overhaul, body work, tires, and mechanical fix.' },
  ];

  const BankTable = ({ title, details, themeColor }: { title: string, details: any[], themeColor: string }) => (
    <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full transform hover:shadow-2xl transition-all">
      <div className={`py-6 px-8 text-center text-white font-black text-2xl uppercase tracking-wider`} style={{ backgroundColor: themeColor }}>
        {title}
      </div>
      <div className="flex-grow">
        {details.length === 0 ? (
          <div className="p-12 text-center text-gray-300">
            <i className="fa-solid fa-spinner animate-spin text-2xl"></i>
          </div>
        ) : (
          details.map((item, idx) => (
            <div key={idx} className={`flex flex-col sm:flex-row items-start sm:items-center py-5 px-8 border-b border-gray-100 last:border-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
              <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest w-full sm:w-1/3 mb-1 sm:mb-0">
                {item.label}
              </span>
              <div className="w-full sm:w-2/3 flex items-center justify-between gap-3">
                <span className="text-[#1a2e3b] font-bold text-sm md:text-base break-all sm:break-normal">
                  {item.value}
                </span>
                {item.copyable && (
                  <button 
                    onClick={() => copyToClipboard(item.value, `${title}-${item.label}`)}
                    className="shrink-0 text-[#f16e22] hover:text-[#d65d1b] transition-colors p-2 rounded-lg hover:bg-orange-50 bg-gray-50 sm:bg-transparent"
                    title="Copy to clipboard"
                  >
                    <i className={`fas ${copiedField === `${title}-${item.label}` ? 'fa-check' : 'fa-copy'}`}></i>
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHeader title="Support Restoration" breadcrumb="Home > Donate > Motorcycle Support" />
      
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Mechanical Sadaqah</h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b]">Fund a <span className="text-[#f16e22]">Restoration</span></h3>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Your contributions help keep a rider safe on the road. By funding bike repairs, you are directly enabling a person to continue earning for their family.
          </p>
        </div>

        {/* Impact Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {impactItems.map((tier, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-gray-100 text-center hover:border-[#f16e22] transition-all group">
              <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-[#f16e22] transition-colors">
                <i className={`${tier.icon} text-3xl text-[#f16e22] group-hover:text-white transition-colors`}></i>
              </div>
              <h4 className="text-2xl font-bold text-[#1a2e3b] mb-2">{tier.type}</h4>
              <p className="text-[#f16e22] font-black text-xl mb-4">{tier.price}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{tier.description}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <BankTable title="Restoration Fund Account" details={bankData} themeColor="#1a2e3b" />
        </div>

        <div className="mt-20 bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border-4 border-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full -mr-32 -mt-32 -z-0"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 text-center md:text-left">
              <div className="md:w-1/3">
                 <div className="w-24 h-24 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0">
                    <i className="fas fa-wrench text-4xl text-[#f16e22]"></i>
                 </div>
                 <h4 className="text-3xl font-black text-[#1a2e3b]">Why it Matters</h4>
                 <p className="text-gray-500 mt-4 leading-relaxed">
                    A safe bike means a safe rider. Many delivery riders are the sole breadwinners for families of 6-8 people. Your donation ensures they don't face unemployment due to bike failure.
                 </p>
              </div>
              <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <h5 className="font-bold text-[#1a2e3b] text-xl flex items-center justify-center md:justify-start">
                       <i className="fas fa-camera mr-3 text-[#f16e22]"></i>
                       Visual Updates
                    </h5>
                    <p className="text-sm text-gray-500">Donors who fund a full restoration (PKR 18,000) receive a before-and-after video of the bike they helped restore.</p>
                 </div>
                 <div className="space-y-4">
                    <h5 className="font-bold text-[#1a2e3b] text-xl flex items-center justify-center md:justify-start">
                       <i className="fab fa-whatsapp mr-3 text-[#f16e22]"></i>
                       WhatsApp Share
                    </h5>
                    <p className="text-sm text-gray-500">Please WhatsApp your transfer screenshot to <span className="text-[#f16e22] font-bold">+92 300 8999982</span> so we can acknowledge your mechanical Sadaqah.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default MotorcycleDonation;
