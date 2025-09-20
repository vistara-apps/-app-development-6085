import React from 'react';
import SponsorCard from './SponsorCard';
import { sponsors } from '../data/mockData';
import { Heart, Handshake } from 'lucide-react';

const SponsorsSection = () => {
  return (
    <section id="sponsors" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 text-purple-600 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Naši partneři</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Děkujeme našim sponzorům za podporu a důvěru v náš klub
          </p>
        </div>

        {/* Main Sponsors */}
        <div className="mb-16">
          <div className="flex items-center justify-center mb-8">
            <Handshake className="w-6 h-6 text-purple-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Hlavní partneři</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sponsors.map((sponsor) => (
              <SponsorCard key={sponsor.id} sponsor={sponsor} variant="logoOnly" />
            ))}
          </div>
        </div>

        {/* Partnership Benefits */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Proč spolupracovat s NK Opava?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Věrní fanoušci</h4>
              <p className="text-gray-600">
                Naši příznivci aktivně podporují klub a sledují naše úspěchy
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Handshake className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Dlouhodobé partnerství</h4>
              <p className="text-gray-600">
                Budujeme trvalé vztahy založené na vzájemné důvěře a úspěchu
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Místní komunita</h4>
              <p className="text-gray-600">
                Silné kořeny v Opavě a okolí s aktivním zapojením do komunitního života
              </p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <button className="bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors">
              Staňte se naším partnerem
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;