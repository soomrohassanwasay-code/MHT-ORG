import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import PolicyModal from './PolicyModal';

const Footer: React.FC = () => {
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | null>(null);

  const socialLinks = [
    { icon: 'fa-brands fa-facebook-f', label: 'Facebook', href: 'https://www.facebook.com/Mustafahanif26/' },
    { icon: 'fa-brands fa-whatsapp', label: 'WhatsApp', href: 'https://wa.me/923008999982' },
    { icon: 'fa-brands fa-instagram', label: 'Instagram', href: 'https://www.instagram.com/mustafahanif26/' },
    { icon: 'fa-brands fa-youtube', label: 'YouTube', href: 'https://www.youtube.com/@MustafaHanifTrust' },
    { icon: 'fa-brands fa-x-twitter', label: 'Twitter', href: 'https://x.com/Mustafahanif26' },
  ];

  return (
    <footer className="bg-[#1a2e3b] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Column 1: About */}
          <div className="space-y-6">
            <Link to="/" className="inline-block transition-transform hover:scale-105">
              <Logo className="h-16" variant="white" />
            </Link>
            <div className="space-y-4">
              <p className="text-gray-400 text-sm leading-relaxed">
                Office bearing No 615, 6th Floor, Project known as Mashriq Center situated at Gulshan-e-Iqbal, Block-14 Sir Shah Muhammad Suleman Road, Karachi.
              </p>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center group">
                  <div className="w-6 flex justify-start mr-2">
                    <i className="fa-brands fa-whatsapp text-[#f16e22] text-lg"></i>
                  </div>
                  <span className="group-hover:text-white transition-colors">+92 300 8999982</span>
                </li>
                <li className="flex items-center group">
                  <div className="w-6 flex justify-start mr-2">
                    <i className="fa-solid fa-phone text-[#f16e22] text-xs"></i>
                  </div>
                  <span className="group-hover:text-white transition-colors">021 34890425</span>
                </li>
                <li className="flex items-center group">
                  <div className="w-6 flex justify-start mr-2">
                    <i className="fa-solid fa-envelope text-[#f16e22] text-xs"></i>
                  </div>
                  <span className="group-hover:text-white transition-colors">info@mustafahaniftrust.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: Major Pillars */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold border-b-2 border-[#f16e22] pb-2 inline-block">Major Pillars</h3>
            <ul className="grid grid-cols-1 gap-y-3">
              {[
                { label: 'Employment Support', path: '/projects/employment' },
                { label: 'Marriage Support', path: '/projects/marriage' },
                { label: 'Masjid Projects', path: '/projects/masjid' },
                { label: 'Community Services', path: '/projects/community' },
                { label: 'Healthcare Support', path: '/projects/healthcare' },
                { label: 'Water Support', path: '/projects/water-wells' }
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 hover:text-[#f16e22] transition-colors flex items-center group">
                    <i className="fa-solid fa-chevron-right mr-2 text-[10px] text-[#f16e22] group-hover:translate-x-1 transition-transform"></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Registration & Socials */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-bold border-b-2 border-[#f16e22] pb-2 inline-block">Registration</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p><span className="text-white font-semibold">National Tax Number:</span> 4792637-7</p>
                <p><span className="text-white font-semibold">Charity Reg Number:</span> KAR/EAST/002/2021</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold border-b-2 border-[#f16e22] pb-2 inline-block">Connect With Us</h3>
              <div className="flex flex-wrap gap-2.5 items-center pt-2">
                {socialLinks.map((social, idx) => (
                  <a 
                    key={idx} 
                    href={social.href} 
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#f16e22] hover:border-[#f16e22] transition-all duration-300 transform hover:-translate-y-1 group shadow-md"
                  >
                    <i className={`${social.icon} text-base`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#f16e22] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium text-white">
          <p>© 2026 Mustafa Hanif Trust. All Rights Reserved.</p>
          <div className="mt-2 md:mt-0 space-x-6 flex items-center">
            <button 
              onClick={() => setActivePolicy('privacy')}
              className="hover:underline transition-all cursor-pointer"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => setActivePolicy('terms')}
              className="hover:underline transition-all cursor-pointer"
            >
              Terms of Service
            </button>
            <span className="opacity-30">|</span>
            <Link to="/admin/login" className="text-white/80 hover:text-white flex items-center gap-1.5 font-black uppercase text-[10px] tracking-widest transition-all">
              <i className="fa-solid fa-lock text-[8px]"></i> Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Modals */}
      <PolicyModal 
        isOpen={activePolicy === 'privacy'} 
        onClose={() => setActivePolicy(null)}
        title="Privacy Policy"
      >
        <div className="space-y-6">
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">1. Data Collection</h4>
            <p>Mustafa Hanif Trust respects your privacy. We collect minimal personal information solely for processing donations and providing impact updates. This may include your name, email, and transaction details.</p>
          </section>
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">2. Use of Information</h4>
            <p>Your data is used strictly for administrative purposes, tax receipting, and internal record-keeping. We do not sell, trade, or share your personal information with third parties for marketing purposes.</p>
          </section>
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">3. Security</h4>
            <p>We implement robust security measures to protect your information. All donation data is handled through secure, bank-verified channels with industry-standard encryption.</p>
          </section>
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">4. Contact Us</h4>
            <p>If you have any questions regarding your privacy or wish to update your records, please contact us at info@mustafahaniftrust.com.</p>
          </section>
        </div>
      </PolicyModal>

      <PolicyModal 
        isOpen={activePolicy === 'terms'} 
        onClose={() => setActivePolicy(null)}
        title="Terms of Service"
      >
        <div className="space-y-6">
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">1. Donation Commitment</h4>
            <p>By making a donation to Mustafa Hanif Trust, you acknowledge that funds will be used for the specified welfare program or where the need is most urgent within our mission scope.</p>
          </section>
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">2. Transparency</h4>
            <p>We provide regular updates and reports on project progress. While we strive for absolute accuracy, field conditions in remote areas may occasionally lead to operational adjustments.</p>
          </section>
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">3. Intellectual Property</h4>
            <p>All content, images, and videos on this website are the property of Mustafa Hanif Trust. Unauthorized use or reproduction for commercial purposes is strictly prohibited.</p>
          </section>
          <section>
            <h4 className="font-bold text-[#1a2e3b] text-lg mb-2">4. Governing Law</h4>
            <p>These terms are governed by the laws of Pakistan. Any disputes arising from the use of this website or our services shall be subject to the jurisdiction of the courts in Karachi.</p>
          </section>
        </div>
      </PolicyModal>
    </footer>
  );
};

export default Footer;