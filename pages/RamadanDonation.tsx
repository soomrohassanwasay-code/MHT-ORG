
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';

const RamadanDonation: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const sadqaDetails = [
    { label: 'Bank Name', value: 'Bank Islami Pakistan Limited' },
    { label: 'IBAN Number', value: 'PK26BKIP0113200321580001', copyable: true },
    { label: 'Account Number', value: '11320032158-0001', copyable: true },
    { label: 'Account Title', value: 'Mustafa Hanif Trust' },
    { label: 'Branch', value: 'II chundigarh Road, Karachi' },
    { label: 'Note', value: 'Please mention "Ramadan Sadqa/Fitrana"' },
  ];

  const zakatDetails = [
    { label: 'Bank Name', value: 'United Bank Limited' },
    { label: 'IBAN Number', value: 'PK68UNIL0110005000498604', copyable: true },
    { label: 'Account Number', value: '79035000498604', copyable: true },
    { label: 'Account Title', value: 'Mustafa Hanif Trust' },
    { label: 'Branch', value: 'Kehkashan Clifton' },
    { label: 'Note', value: 'Please mention "Ramadan Zakat"' },
  ];

  const BankTable = ({ title, details, themeColor }: { title: string, details: any[], themeColor: string }) => (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full transform hover:scale-[1.01] transition-transform">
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
              <span className={`font-bold text-sm sm:text-base break-all ${item.label === 'Note' ? 'text-[#f16e22] italic' : 'text-[#1a2e3b]'}`}>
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
      <PageHeader title="Ramadan Giving" breadcrumb="Home > Donate > Ramadan" />
      
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Blessed Contributions</h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b]">Empower a Family this <span className="text-[#f16e22]">Ramadan</span></h3>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            Your Ramadan donations provide Zakat-ul-Fitr, Iftar meals, and essential ration bags to those in dire need. Share your blessings in this holy month.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          <BankTable title="Ramadan Sadqa / Fitrana" details={sadqaDetails} themeColor="#f16e22" />
          <BankTable title="Ramadan Zakat" details={zakatDetails} themeColor="#f16e22" />
        </div>

        <div className="mt-20 bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border-4 border-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-orange-50 rounded-full -mr-32 -mt-32 -z-0"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/3">
                 <div className="w-24 h-24 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                    <i className="fas fa-hand-holding-heart text-4xl text-[#f16e22]"></i>
                 </div>
                 <h4 className="text-3xl font-black text-[#1a2e3b]">Specified Impact</h4>
                 <p className="text-gray-500 mt-4 leading-relaxed">
                    By donating through this page, your funds are automatically flagged for our Ramadan Relief Drive, ensuring they are used for food distribution and Iftar programs.
                 </p>
              </div>
              <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <h5 className="font-bold text-[#1a2e3b] text-xl flex items-center">
                       <i className="fas fa-calendar-alt mr-3 text-[#f16e22]"></i>
                       Fitrana & Fidya
                    </h5>
                    <p className="text-sm text-gray-500">Calculate your Fitrana and Fidya based on current market rates and contribute here to ensure it reaches the deserving before Eid prayer.</p>
                 </div>
                 <div className="space-y-4">
                    <h5 className="font-bold text-[#1a2e3b] text-xl flex items-center">
                       <i className="fas fa-bullhorn mr-3 text-[#f16e22]"></i>
                       Confirm Transfer
                    </h5>
                    <p className="text-sm text-gray-500">Please WhatsApp your transfer screenshot to <span className="text-[#f16e22] font-bold">+92 300 8999982</span> so we can acknowledge your specialized Ramadan contribution.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      <section className="py-12 bg-white border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center space-x-2"><i className="fas fa-certificate text-2xl"></i> <span className="font-black text-sm uppercase">Ramadan Certified</span></div>
            <div className="flex items-center space-x-2"><i className="fas fa-university text-2xl"></i> <span className="font-black text-sm uppercase">Secure Bank Link</span></div>
            <div className="flex items-center space-x-2"><i className="fas fa-file-invoice-dollar text-2xl"></i> <span className="font-black text-sm uppercase">100% Transparency</span></div>
            <div className="flex items-center space-x-2"><i className="fas fa-heart text-2xl"></i> <span className="font-black text-sm uppercase">Direct Outreach</span></div>
         </div>
      </section>
    </div>
  );
};

export default RamadanDonation;
