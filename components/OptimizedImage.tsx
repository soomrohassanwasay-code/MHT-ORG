import React, { useState, useMemo } from 'react';

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  aspectRatio?: 'video' | 'square' | 'portrait' | 'auto';
  className?: string;
  priority?: boolean;
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({ 
  src, 
  alt, 
  aspectRatio = 'auto', 
  className = '', 
  priority = false,
  ...props 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  // Performance Engine: Automatically rewrite Unsplash URLs to use WebP and smaller sizes
  const optimizedSrc = useMemo(() => {
    if (!src) return '';
    if (src.includes('unsplash.com')) {
      const url = new URL(src);
      url.searchParams.set('auto', 'format,compress');
      url.searchParams.set('q', '75'); // High quality compression
      url.searchParams.set('fm', 'webp'); // Force WebP
      // If it's a thumbnail/small item, limit width
      if (className.includes('w-24') || className.includes('h-16')) {
        url.searchParams.set('w', '400');
      } else {
        url.searchParams.set('w', '1200');
      }
      return url.toString();
    }
    return src;
  }, [src, className]);

  const aspectClasses = {
    video: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    auto: '',
  };

  const placeholderUrl = 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=40&w=100&auto=format&fm=webp';

  return (
    <div className={`relative overflow-hidden bg-gray-100 ${aspectClasses[aspectRatio]} ${className}`}>
      {/* Skeleton / Low-res Placeholder */}
      {!isLoaded && !error && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
      )}

      <img
        src={error ? placeholderUrl : optimizedSrc}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        onError={() => setError(true)}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`w-full h-full object-cover transition-opacity duration-300 ease-in-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
};

export default OptimizedImage;