
import React from 'react';
import PageHeader from '../components/PageHeader';

const Contact: React.FC = () => {
  return (
    <div>
      <PageHeader title="Contact Us" breadcrumb="Home > Contact Us" />
      
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info & Form */}
          <div className="space-y-12">
            <div>
              <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-sm mb-4">Get in Touch</h2>
              <h3 className="text-5xl font-black text-[#1a2e3b] mb-8">Send Us a <span className="text-[#f16e22]">Message</span></h3>
              <p className="text-gray-500 text-lg">Have questions about our projects or want to volunteer? Fill out the form below and we'll get back to you shortly.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#1a2e3b] mb-2">Full Name</label>
                  <input type="text" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-3 focus:border-[#f16e22] outline-none transition-colors" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#1a2e3b] mb-2">Email Address</label>
                  <input type="email" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-3 focus:border-[#f16e22] outline-none transition-colors" placeholder="Enter your email" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1a2e3b] mb-2">Subject</label>
                <input type="text" className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-3 focus:border-[#f16e22] outline-none transition-colors" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#1a2e3b] mb-2">Message</label>
                <textarea rows={5} className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-5 py-3 focus:border-[#f16e22] outline-none transition-colors" placeholder="Your message here..."></textarea>
              </div>
              <button type="submit" className="bg-[#f16e22] text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-[#d65d1b] transition-all transform hover:-translate-y-1 shadow-xl shadow-orange-900/20">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details Cards */}
          <div className="space-y-8">
            <div className="bg-[#1a2e3b] text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
                <i className="fas fa-map-marked-alt text-8xl"></i>
              </div>
              <h4 className="text-2xl font-black mb-6 border-b border-white/10 pb-4">Office Details</h4>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-6 shrink-0">
                    <i className="fas fa-building text-xl text-[#f16e22]"></i>
                  </div>
                  <div>
                    <p className="font-bold text-[#f16e22] text-sm uppercase mb-1">Address</p>
                    <p className="text-gray-300 leading-relaxed">Office No 615, 6th Floor, Mashriq Center, Gulshan-e-Iqbal, Block-14, Sir Shah Muhammad Suleman Road, Karachi.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-6 shrink-0">
                    <i className="fas fa-phone-alt text-xl text-[#f16e22]"></i>
                  </div>
                  <div>
                    <p className="font-bold text-[#f16e22] text-sm uppercase mb-1">Phone</p>
                    <p className="text-gray-300 text-lg font-semibold">+92 300 8999982</p>
                    <p className="text-gray-300">021 34890425</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-6 shrink-0">
                    <i className="fas fa-envelope text-xl text-[#f16e22]"></i>
                  </div>
                  <div>
                    <p className="font-bold text-[#f16e22] text-sm uppercase mb-1">Email</p>
                    <p className="text-gray-300">info@mustafahaniftrust.com</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Google Map Integration */}
            <div className="h-[400px] w-full bg-gray-200 rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.3377741366115!2d67.07486257529402!3d24.897442377903806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33ed944ab48c9%3A0xc89625d8cdf28b0c!2sMashriq%20Center!5e0!3m2!1sen!2spk!4v1710342345678!5m2!1sen!2spk"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
                title="Office Location Map"
              ></iframe>
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 pointer-events-none group-hover:opacity-0 transition-opacity">
                <i className="fas fa-location-dot text-[#f16e22]"></i>
                <span className="text-xs font-bold text-[#1a2e3b] uppercase tracking-wider">Mashriq Center, Karachi</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
