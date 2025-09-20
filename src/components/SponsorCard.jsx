import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

const SponsorCard = ({ sponsor, variant = 'logoOnly' }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleClick = () => {
    window.open(sponsor.websiteUrl, '_blank', 'noopener,noreferrer');
  };

  if (variant === 'logoWithText') {
    return (
      <div 
        className="bg-white rounded-2xl shadow-lg card-hover cursor-pointer border border-gray-100 group"
        onClick={handleClick}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{sponsor.name}</h3>
            <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
          </div>
          
          <div className="relative">
            {!imageLoaded && (
              <div className="w-full h-24 bg-gray-200 rounded-xl animate-pulse"></div>
            )}
            <img 
              src={sponsor.logoUrl} 
              alt={sponsor.name}
              className={`w-full h-24 object-cover rounded-xl ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-white rounded-2xl shadow-lg card-hover cursor-pointer border border-gray-100 group"
      onClick={handleClick}
    >
      <div className="p-6">
        <div className="relative">
          {!imageLoaded && (
            <div className="w-full h-32 bg-gray-200 rounded-xl animate-pulse flex items-center justify-center">
              <span className="text-gray-400 font-medium">{sponsor.name}</span>
            </div>
          )}
          <img 
            src={sponsor.logoUrl} 
            alt={sponsor.name}
            className={`w-full h-32 object-cover rounded-xl transition-transform group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-xl transition-colors flex items-center justify-center">
            <ExternalLink className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
        
        <h3 className="text-center font-semibold text-gray-900 mt-4 group-hover:text-purple-600 transition-colors">
          {sponsor.name}
        </h3>
      </div>
    </div>
  );
};

export default SponsorCard;