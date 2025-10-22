import React from 'react';
import { Ad } from '../types';

interface AdBannerProps {
  ad: Ad;
}

const AdBanner: React.FC<AdBannerProps> = ({ ad }) => {
  const sizeClasses = {
    'banner-lg': 'max-w-[970px] aspect-[970/250]',
    'banner-md': 'max-w-[728px] aspect-[728/90]',
    'banner-sm': 'w-[300px] h-[250px]',
  };

  return (
    <div className="my-8 flex justify-center">
      <div className="relative group w-full flex justify-center">
        <a href={ad.linkUrl} target="_blank" rel="noopener noreferrer" className={`block ${sizeClasses[ad.type]}`}>
          <img 
            src={ad.imageUrl} 
            alt={`Advertisement for ${ad.advertiser}`} 
            className="w-full h-full object-cover rounded-lg" 
          />
        </a>
        <span className="absolute top-2 right-2 bg-black/60 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm pointer-events-none">
          Sponsored
        </span>
      </div>
    </div>
  );
};

export default AdBanner;
