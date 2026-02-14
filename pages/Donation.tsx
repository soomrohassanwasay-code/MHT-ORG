
import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { fetchSiteAsset, fetchAllAssets } from '../services/imageService';

const Donation: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [sadqaData, setSadqaData] = useState<any[]>([]);
  const [zakatData, setZakatData] = useState<any[]>([]);

  useEffect(() => {
    const loadBankDetails = async () => {
      // 1. PERFORMANCE: Bulk fetch all assets in one trip
      await fetchAllAssets();

      // 2. These calls are now instant (sync memory access)
      const [sName, sIban, sAcc, sTitle, sBranch, sCode, zName, zIban, zAcc, zTitle, zBranch, zCode] = await Promise.all([
        fetchSiteAsset('bank_sadqa_name', 'Bank Islami Pakistan Limited'),
        fetchSiteAsset('bank_sadqa_iban', 'PK26BKIP0113200321580001'),
        fetchSiteAsset('bank_sadqa_acc', '11320032158-0001'),
        fetchSiteAsset('bank_sadqa_title', 'Mustafa Hanif Trust'),
        fetchSiteAsset('bank_sadqa_branch', 'II chundigarh Road, Karachi'),
        fetchSiteAsset('bank_sadqa_code', '1132'),
        fetchSiteAsset('bank_zakat_name', 'United Bank Limited'),
        fetchSiteAsset('bank_zakat_iban', 'PK68UNIL0110005000498604'),
        fetchSiteAsset('bank_zakat_acc', '79035000498604'),
        fetchSiteAsset('bank_zakat_title', 'Mustafa Hanif Trust'),
        fetchSiteAsset('bank_zakat_branch', 'Kehkashan Clifton'),
        fetchSiteAsset('bank_zakat_code', '7903')
      ]);

      setSadqaData([
        { label: 'Bank Name', value: sName },
        { label: 'IBAN Number', value: sIban, copyable: true },
        { label: 'Account Number', value: sAcc, copyable: true },
        { label: 'Account Title', value: sTitle },
        { label: 'Branch', value: sBranch },
        { label: 'Branch code', value: sCode },
      ]);

      setZakatData([
        { label: 'Bank Name', value: zName },
        { label: 'IBAN Number', value: zIban, copyable: true },
        { label: 'Account Number', value: zAcc, copyable: true },
        { label: 'Account Title', value: zTitle },
        { label: 'Branch', value: zBranch },
        { label: 'Branch code', value: zCode },
      ]);
    };

    loadBankDetails();
  }, []);

  const copyToClipboard = (text: string, fieldId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const BankTable = ({ title, details, themeColor }: { title: string, details: any[], themeColor: string }) => (
    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col h-full transform hover:shadow-2xl transition-all">
      <div className={`py-4 sm:py-6 px-6 sm:px-8 text-center text-white font-black text-lg sm:text-2xl uppercase tracking-wider`} style={{ backgroundColor: themeColor }}>
        {title}
      </div>
      <div className="flex-grow">
        {details.length === 0 ? (
          <div className="p-12 text-center text-gray-200">
            <i className="fa-solid fa-spinner animate-spin text-2xl"></i>
          </div>
        ) : (
          details.map((item, idx) => (
            <div key={idx} className={`flex flex-col sm:flex-row items-start sm:items-center py-4 sm:py-5 px-6 sm:px-8 border-b border-gray-100 last:border-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
              <span className="text-gray-400 font-bold uppercase text-[9px] sm:text-[10px] tracking-widest w-full sm:w-1/3 mb-1 sm:mb-0">
                {item.label}
              </span>
              <div className="w-full sm:w-2/3 flex items-center justify-between gap-3">
                <span className="text-[#1a2e3b] font-bold text-xs sm:text-sm md:text-base break-all sm:break-normal">
                  {item.value}
                </span>
                {item.copyable && (
                  <button 
                    onClick={() => copyToClipboard(item.value, `${title}-${item.label}`)}
                    className="shrink-0 text-[#f16e22] hover:text-[#d65d1b] transition-colors p-2 rounded-lg hover:bg-orange-50 bg-gray-50 sm:bg-transparent"
                    title="Copy to clipboard"
                  >
                    <i className={`fas ${copiedField === `${title}-${item.label}` ? 'fa-check' : 'fa-copy'} text-xs sm:text-base`}></i>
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
      <PageHeader title="Donate Now" breadcrumb="Home > Donate" />
      
      <section className="py-12 sm:py-24 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-xs sm:text-sm mb-3 sm:mb-4">Ways to Contribute</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1a2e3b]">Support Our <span className="text-[#f16e22]">Causes</span></h3>
          <p className="text-gray-500 mt-4 sm:mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Your generous contributions enable us to continue our vital welfare projects. Choose the appropriate account below for your donation type.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-stretch">
          <BankTable title="Donate For Sadqa" details={sadqaData} themeColor="#f16e22" />
          <BankTable title="Donate For Zakat" details={zakatData} themeColor="#f16e22" />
        </div>

        <div className="mt-16 sm:mt-24 bg-white p-6 sm:p-10 md:p-16 rounded-2xl sm:rounded-[3rem] shadow-2xl border-2 sm:border-4 border-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 sm:w-64 h-32 sm:h-64 bg-orange-50 rounded-full -mr-16 sm:-mr-32 -mt-16 sm:-mt-32 -z-0"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-10 sm:gap-12">
              <div className="w-full md:w-1/3">
                 <div className="w-16 h-16 sm:w-24 sm:h-24 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                    <i className="fas fa-shield-heart text-2xl sm:text-4xl text-[#f16e22]"></i>
                 </div>
                 <h4 className="text-2xl sm:text-3xl font-black text-[#1a2e3b]">Transparency First</h4>
                 <p className="text-gray-500 mt-4 leading-relaxed text-sm sm:text-base">
                    Every penny you donate is tracked and utilized directly for the designated welfare programs. We maintain strict records to ensure full accountability.
                 </p>
              </div>
              <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                 <div className="space-y-3 sm:space-y-4">
                    <h5 className="font-bold text-[#1a2e3b] text-lg sm:text-xl flex items-center">
                       <i className="fas fa-receipt mr-3 text-[#f16e22]"></i>
                       Tax Benefits
                    </h5>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">Mustafa Hanif Trust is a registered NPO. Your donations are eligible for tax exemptions under local regulations (NTN: 4792637-7).</p>
                 </div>
                 <div className="space-y-3 sm:space-y-4">
                    <h5 className="font-bold text-[#1a2e3b] text-lg sm:text-xl flex items-center">
                       <i className="fas fa-bullhorn mr-3 text-[#f16e22]"></i>
                       Get Receipt
                    </h5>
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">Once you have made a transfer, please send a screenshot of the confirmation to <span className="text-[#f16e22] font-bold">info@mustafahaniftrust.com</span> to receive your donation receipt.</p>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Donation;
