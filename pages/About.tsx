import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import { fetchSiteAsset } from '../services/imageService';
import OptimizedImage from '../components/OptimizedImage';

const About: React.FC = () => {
  const [founderImg, setFounderImg] = useState('https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800');
  const [aboutSecondaryImg, setAboutSecondaryImg] = useState('https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800');

  useEffect(() => {
    fetchSiteAsset('about_founder_img', founderImg).then(setFounderImg);
    fetchSiteAsset('about_secondary_img', aboutSecondaryImg).then(setAboutSecondaryImg);
  }, []);

  return (
    <div className="bg-white">
      <PageHeader title="About Us" breadcrumb="Home > About Us" />
      
      {/* Visionary Section */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-2/5 w-full">
            <div className="relative group max-w-md mx-auto lg:mx-0">
              <div className="absolute -inset-4 bg-orange-50 rounded-[2rem] -z-10 transform rotate-2"></div>
              <OptimizedImage 
                src={founderImg} 
                alt="Mustafa Hanif - Founder" 
                aspectRatio="portrait"
                className="rounded-2xl shadow-2xl border-4 border-white group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#1a2e3b] text-white p-6 sm:p-8 rounded-2xl shadow-2xl border-b-4 border-[#f16e22] z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f16e22] mb-1">Founder & Chairman</p>
                <p className="text-xl sm:text-3xl font-black">Mustafa Hanif</p>
              </div>
            </div>
          </div>
          <div className="lg:w-3/5 w-full mt-12 lg:mt-0">
            <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">The Visionary</h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#1a2e3b] mb-8 leading-tight">Leading with <span className="text-[#f16e22]">Empathy</span> & Integrity</h3>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed text-justify">
              <p>
                Mustafa Hanif Trust is a premier Non-Profit Organization dedicated to transformative welfare programs. Our work spans from installing vital water infrastructure in remote regions to providing comprehensive healthcare support for underprivileged families who lack access to life-saving treatments.
              </p>
              <p>
                We operate on the fundamental belief that dignity and basic necessities are universal rights. Our foundation is built on the pillars of transparency, direct impact, and sustainable community development.
              </p>
              <p>
                Since our formal establishment in 2021, we have executed numerous high-impact initiatives:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                {[
                  'Marriage Support for Families',
                  'Educational Scholarship Grants',
                  'Emergency Flood Relief',
                  'Senior Healthcare Programs',
                  'Solar-Powered Water Wells',
                  'Daily Subsidized Kitchens'
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                      <i className="fas fa-check text-[#f16e22] text-[10px]"></i>
                    </div>
                    <span className="text-gray-700 font-semibold text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Strategy Section (Consolidated) */}
      <section className="py-24 bg-[#1a2e3b] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <OptimizedImage src={aboutSecondaryImg} alt="Secondary Visual" className="w-full h-full grayscale" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Our Purpose</h2>
            <h3 className="text-4xl font-black text-white">How We <span className="text-[#f16e22]">Operate</span></h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-[5rem] -mr-12 -mt-12 transition-all group-hover:bg-[#f16e22]"></div>
              <h3 className="text-3xl font-black text-[#1a2e3b] mb-6 flex items-center relative z-10">
                <span className="w-12 h-12 bg-[#f16e22] text-white rounded-xl flex items-center justify-center mr-4 text-xl shadow-lg">1</span>
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg relative z-10">
                To empower the underserved communities of Pakistan by providing immediate relief during crises and implementing sustainable solutions for long-term health, education, and economic stability.
              </p>
            </div>
            <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-[5rem] -mr-12 -mt-12 transition-all group-hover:bg-[#f16e22]"></div>
              <h3 className="text-3xl font-black text-[#1a2e3b] mb-6 flex items-center relative z-10">
                <span className="w-12 h-12 bg-[#f16e22] text-white rounded-xl flex items-center justify-center mr-4 text-xl shadow-lg">2</span>
                Our Strategy
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg relative z-10">
                We focus on grassroots mobilization, transparency in funding, and direct community involvement to ensure our projects meet the actual needs of the people we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Our DNA</h2>
            <h3 className="text-4xl font-black text-[#1a2e3b]">Our Core <span className="text-[#f16e22]">Values</span></h3>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">The guiding principles that ensure every donation creates maximum impact for humanity.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Transparency', desc: 'We maintain a 100% transparent financial model, ensuring donors see exactly where their contributions are working.', icon: 'fas fa-shield-alt' },
              { title: 'Inclusivity', desc: 'Our services are provided to all human beings, irrespective of their creed, color, or social background.', icon: 'fas fa-hand-holding-heart' },
              { title: 'Impact', desc: 'We don\'t just provide aid; we build sustainable solutions that empower communities to become self-sufficient.', icon: 'fas fa-chart-line' },
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-10 rounded-2xl shadow-xl border-t-4 border-transparent hover:border-[#f16e22] transition-all group">
                <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center mb-8 group-hover:bg-[#f16e22] transition-colors">
                  <i className={`${value.icon} text-2xl text-[#f16e22] group-hover:text-white transition-colors`}></i>
                </div>
                <h4 className="text-2xl font-bold mb-4 text-[#1a2e3b]">{value.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
