import React from 'react';
import { Sponsor } from '../types';

interface SponsorsDisplayProps {
  sponsors: Sponsor[];
}

const SponsorsDisplay: React.FC<SponsorsDisplayProps> = ({ sponsors }) => {
  return (
    <div className="mt-12 bg-bolavision-grey p-6 rounded-lg">
      <h3 className="text-center text-sm font-semibold text-gray-400 tracking-wider uppercase mb-6">
        Our Valued Sponsors
      </h3>
      <div className="flex justify-center items-center gap-8 flex-wrap">
        {sponsors.map((sponsor, index) => (
          <div key={index} className="flex-shrink-0">
            <img 
              src={sponsor.logoUrl} 
              alt={sponsor.name} 
              className="h-12 md:h-16 max-w-xs object-contain"
              title={sponsor.name}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SponsorsDisplay;
