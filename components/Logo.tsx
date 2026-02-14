
import React, { useState, useEffect } from 'react';
import { fetchSiteAsset, subscribeToAssets } from '../services/imageService';

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'default' | 'white';
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", showText = true, variant = 'default' }) => {
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const blueColor = variant === 'white' ? '#FFFFFF' : '#12354a';
  const orangeColor = '#f16e22';

  useEffect(() => {
    // Initial fetch of the logo
    fetchSiteAsset('site_logo', '').then(url => {
      if (url && url.length > 20) {
        setCustomLogoUrl(url);
        setIsLoaded(true);
      }
    });

    // Subscribe to real-time changes for site_assets
    const channel = subscribeToAssets((key, url) => {
      if (key === 'site_logo') {
        setCustomLogoUrl(url && url.length > 20 ? url : null);
        setIsLoaded(true);
      }
    });

    return () => {
      channel.unsubscribe();
    };
  }, []);

  // Professional SVG design remains the fallback if no custom logo is uploaded
  const renderFallbackLogo = () => (
    <svg 
      viewBox="0 0 140 100" 
      className="h-full w-auto drop-shadow-sm" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M10 55C10 25 35 10 70 10C105 10 130 25 130 55" 
        stroke={orangeColor} 
        strokeWidth="8" 
        strokeLinecap="round"
      />
      <circle cx="70" cy="32" r="7" fill={blueColor} />
      <path d="M58 75L70 50L82 75H58Z" fill={blueColor} />
      <circle cx="35" cy="45" r="6" fill={orangeColor} />
      <path d="M25 85L35 60L45 85H25Z" fill={orangeColor} transform="rotate(-10, 35, 72.5)"/>
      <circle cx="105" cy="45" r="6" fill={orangeColor} />
      <path d="M95 85L105 60L115 85H95Z" fill={orangeColor} transform="rotate(10, 105, 72.5)"/>
      <path d="M15 95V65L30 80L45 65V95" stroke={blueColor} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M95 95V65M125 95V65M95 80H125" stroke={blueColor} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <div className={`flex items-center gap-2 sm:gap-4 ${className}`}>
      {customLogoUrl ? (
        <img 
          src={customLogoUrl} 
          alt="Mustafa Hanif Trust Logo" 
          className={`h-full w-auto object-contain transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} 
          onLoad={() => setIsLoaded(true)}
          onError={() => setCustomLogoUrl(null)} 
        />
      ) : renderFallbackLogo()}

      {showText && (
        <div className="flex flex-col justify-center -space-y-0.5 sm:-space-y-1">
          <h1 className="font-extrabold text-sm sm:text-lg md:text-2xl lg:text-3xl tracking-tight leading-none" style={{ color: blueColor }}>
            Mustafa Hanif
          </h1>
          <span className="font-bold text-[10px] sm:text-xs md:text-xl lg:text-2xl tracking-wide uppercase leading-none" style={{ color: orangeColor }}>
            Trust
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
