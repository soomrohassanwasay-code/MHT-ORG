
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import OptimizedImage from '../components/OptimizedImage';
import { 
  fetchCampaigns, 
  fetchSiteAsset, 
  fetchAllAssets,
  subscribeToAssets, 
  subscribeToCampaigns 
} from '../services/imageService';
import { Cause } from '../types';

const Home: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Cause[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroSlides, setHeroSlides] = useState<string[]>([]);
  const [aboutPreviewImg, setAboutPreviewImg] = useState('');
  const [showFeaturedSection, setShowFeaturedSection] = useState(true);
  
  const [featuredTitle, setFeaturedTitle] = useState('Emergency Relief Drive');
  const [featuredDesc, setFeaturedDesc] = useState('Join us in providing essential aid to those affected by recent events.');
  const [featuredImg, setFeaturedImg] = useState('');

  const defaultSlides = [
    'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920&fm=webp',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1920&fm=webp',
    'https://images.unsplash.com/photo-1542668595-fa9394e5b686?auto=format&fit=crop&q=80&w=1920&fm=webp',
    'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=1920&fm=webp'
  ];

  const loadHomeData = async () => {
    try {
      // Single bulk fetch for all UI elements
      await fetchAllAssets();
      
      const [camps, vis, title, desc, img, aboutImg] = await Promise.all([
        fetchCampaigns(),
        fetchSiteAsset('show_featured_section', 'true'),
        fetchSiteAsset('featured_campaign_title', 'Emergency Relief Drive'),
        fetchSiteAsset('featured_campaign_desc', 'Join us in providing essential aid to those affected by recent events.'),
        fetchSiteAsset('featured_campaign_img', ''),
        fetchSiteAsset('home_about_preview', 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800&fm=webp')
      ]);

      setCampaigns(camps);
      setShowFeaturedSection(vis === 'true');
      setFeaturedTitle(title);
      setFeaturedDesc(desc);
      setFeaturedImg(img);
      setAboutPreviewImg(aboutImg);
      
      const slides = await Promise.all([
        fetchSiteAsset('hero_slide_1', defaultSlides[0]),
        fetchSiteAsset('hero_slide_2', defaultSlides[1]),
        fetchSiteAsset('hero_slide_3', defaultSlides[2]),
        fetchSiteAsset('hero_slide_4', defaultSlides[3]),
      ]);
      const validSlides = slides.filter(s => s && s.length > 20);
      setHeroSlides(validSlides.length > 0 ? validSlides : defaultSlides);
    } catch (err) {
      console.error("Home data load error:", err);
    }
  };

  useEffect(() => {
    loadHomeData();
    const assetChannel = subscribeToAssets(() => loadHomeData());
    const campaignChannel = subscribeToCampaigns(() => fetchCampaigns().then(setCampaigns));
    return () => {
      assetChannel.unsubscribe();
      campaignChannel.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides]);

  const focusAreas = [
    { title: 'Health care', description: 'Providing quality healthcare and medicines to underprivileged families and the elderly.', icon: 'fa-solid fa-heart-pulse', link: '/projects/healthcare' },
    { title: 'Water Projects', description: 'Over 62 water wells installed across remote areas ensuring clean water for all.', icon: 'fa-solid fa-faucet-drip', link: '/projects/water-overview' },
    { title: 'Employment Support', description: 'Skills training and micro-grants for youth to foster self-reliance and entrepreneurship.', icon: 'fa-solid fa-briefcase', link: '/projects/employment' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Renders immediately with defaults */}
      <section className="relative bg-[#1a2e3b] overflow-hidden min-h-[70vh] md:min-h-[80vh] flex items-center px-4 py-20">
        <div className="absolute inset-0">
          {(heroSlides.length > 0 ? heroSlides : defaultSlides).map((slide, index) => (
            <div 
              key={index} 
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-30' : 'opacity-0'
              }`}
            >
              <OptimizedImage 
                src={slide} 
                alt={`Hero Slide ${index + 1}`} 
                className="w-full h-full object-cover"
                priority={index === 0} 
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6 sm:mb-8">
              Empowering Lives Through <span className="text-[#f16e22]">Compassion</span>
            </h1>
            <p className="text-base sm:text-lg md:text-2xl text-gray-300 mb-8 sm:mb-12 leading-relaxed mx-auto max-w-2xl">
              Mustafa Hanif Trust is dedicated to serving humanity with transparency and integrity. Join us in our mission to build a brighter future.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link to="/donate" className="w-full sm:w-auto bg-[#f16e22] text-white px-10 md:px-12 py-4 rounded-full font-bold text-base md:text-lg hover:bg-[#d65d1b] transition-all transform hover:-translate-y-1 shadow-xl shadow-orange-900/20 text-center">
                Support Our Mission
              </Link>
              <Link to="/projects" className="w-full sm:w-auto bg-white/10 text-white border-2 border-white/20 px-10 md:px-12 py-4 rounded-full font-bold text-base md:text-lg hover:bg-white hover:text-[#1a2e3b] transition-all transform hover:-translate-y-1 backdrop-blur-sm text-center">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:py-24 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {focusAreas.map((area, idx) => (
            <div key={idx} className={`bg-[#f16e22] py-8 px-8 rounded-2xl shadow-xl text-white transform hover:-translate-y-2 transition-transform h-full flex flex-col min-h-[250px] ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-5 shrink-0">
                <i className={`${area.icon} text-2xl`}></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold mb-3">{area.title}</h3>
              <p className="text-white/80 leading-relaxed mb-6 flex-grow text-sm sm:text-base">{area.description}</p>
              <Link to={area.link} className="bg-white text-[#f16e22] px-6 py-2 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors inline-block self-start">
                READ MORE
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Campaign Section */}
      {showFeaturedSection && (
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4">
          <div className="bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[500px] border border-gray-800">
            <div className="w-full lg:w-1/2 relative h-64 lg:h-auto bg-gray-800">
              {featuredImg ? (
                <OptimizedImage src={featuredImg} alt={featuredTitle} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-700">
                  <i className="fa-solid fa-image text-6xl"></i>
                </div>
              )}
              <div className="absolute top-8 left-8">
                <span className="bg-[#f16e22] text-white px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg">Featured Campaign</span>
              </div>
            </div>
            <div className="w-full lg:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-gradient-to-br from-[#1a2e3b] to-black text-white">
              <h2 className="text-[#f16e22] font-black uppercase tracking-[0.3em] text-xs mb-4">Urgent Mission</h2>
              <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">{featuredTitle}</h3>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-lg">{featuredDesc}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/donate" className="bg-[#f16e22] text-white px-10 py-4 rounded-xl font-black text-center uppercase tracking-widest hover:bg-white hover:text-[#f16e22] transition-all">Donate Now</Link>
                <Link to={`/impact-gallery`} className="bg-white/10 border border-white/20 text-white px-10 py-4 rounded-xl font-black text-center uppercase tracking-widest hover:bg-white hover:text-black transition-all">Watch Impact</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Causes Section */}
      <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 border-t border-gray-100">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-xs sm:text-sm font-bold text-[#f16e22] uppercase tracking-[0.3em] mb-3">Our Work</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1a2e3b]">Recent Impact <span className="text-[#f16e22]">Campaigns</span></h3>
          <div className="w-16 sm:w-24 h-1 bg-[#f16e22] mx-auto mt-6 rounded-full"></div>
        </div>

        {campaigns.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {campaigns.map((cause) => (
              <div key={cause.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all border border-gray-100 flex flex-col">
                <OptimizedImage src={cause.imageUrl} alt={cause.title} aspectRatio="video" className="group-hover:scale-105 transition-transform duration-300" />
                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <h4 className="text-base sm:text-lg font-bold text-[#1a2e3b] mb-3 group-hover:text-[#f16e22] transition-colors leading-tight min-h-[3rem] flex items-center">{cause.title}</h4>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed flex-grow line-clamp-3">{cause.description}</p>
                  <Link to={`/impact-gallery`} className="mt-5 inline-flex items-center text-[#f16e22] font-bold text-[10px] uppercase tracking-wider group-hover:gap-3 gap-2 transition-all">
                    PROJECT DETAILS <i className="fa-solid fa-arrow-right text-[9px]"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
             <i className="fa-solid fa-heart-crack text-4xl text-gray-200 mb-4"></i>
             <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Recent Activity...</p>
          </div>
        )}
      </section>

      {/* About Preview */}
      <section className="py-16 sm:py-24 bg-gray-50 border-y border-gray-100 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 sm:gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative max-w-md lg:max-w-none mx-auto">
              <OptimizedImage src={aboutPreviewImg || 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=800&fm=webp'} alt="Our Foundation" className="rounded-2xl shadow-2xl relative z-10" />
              <div className="absolute -top-6 sm:-top-10 -left-6 sm:-left-10 w-24 sm:w-40 h-24 sm:h-40 bg-orange-100 rounded-full -z-0"></div>
              <div className="absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 bg-white p-4 sm:p-6 rounded-2xl shadow-xl z-20">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="text-2xl sm:text-4xl font-black text-[#f16e22]">10k+</div>
                  <div className="text-[10px] sm:text-xs font-bold text-[#1a2e3b] uppercase tracking-wider">Lives Affected<br/>Since 2021</div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h2 className="text-[#f16e22] font-bold uppercase tracking-widest text-xs sm:text-sm mb-4">A Legacy of Service</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-[#1a2e3b] mb-6 sm:mb-8 leading-tight">About <span className="text-[#f16e22]">Mustafa Hanif Trust</span></h3>
            <p className="text-gray-600 leading-relaxed mb-4 sm:mb-6 text-base sm:text-lg">Mustafa Hanif Trust is a Non-Profit Organization working in different welfare programs across Pakistan.</p>
            <p className="text-gray-600 leading-relaxed mb-8 sm:mb-10 text-sm sm:text-base">We focus on providing health care support, water infrastructure, marriage support, and education to ensure a brighter future for the youth.</p>
            <Link to="/about" className="w-full sm:w-auto inline-block bg-[#1a2e3b] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#2c4b61] transition-all shadow-lg">Read Our Full Story</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-[#f16e22] px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-6 sm:mb-8 leading-tight">Ready to make a difference in someone's life?</h2>
          <p className="text-base sm:text-xl mb-10 sm:mb-12 opacity-90 max-w-2xl mx-auto">Your small contribution can provide clean water, medicine, or education to those who need it most.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/donate" className="w-full sm:w-auto bg-white text-[#f16e22] px-12 py-4 rounded-full font-bold text-base md:text-lg hover:bg-gray-100 transition-all shadow-xl text-center">DONATE NOW</Link>
            <Link to="/contact" className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-12 py-4 rounded-full font-bold text-base md:text-lg hover:bg-white hover:text-[#f16e22] transition-all text-center">BECOME A VOLUNTEER</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
