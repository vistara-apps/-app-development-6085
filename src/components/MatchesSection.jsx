import React from 'react';
import MatchCard from './MatchCard';
import { matches } from '../data/mockData';
import { Calendar, TrendingUp } from 'lucide-react';

const MatchesSection = () => {
  const upcomingMatches = matches.filter(match => match.homeScore === null);
  const recentMatches = matches.filter(match => match.homeScore !== null);

  return (
    <section id="matches" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Calendar className="w-8 h-8 text-purple-600 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Zápasy</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sledujte naše nadcházející zápasy a nejnovější výsledky v 1. lize
          </p>
        </div>

        {/* Upcoming Matches */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <TrendingUp className="w-6 h-6 text-green-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Nadcházející zápasy</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingMatches.map((match) => (
              <MatchCard key={match.id} match={match} variant="upcoming" />
            ))}
          </div>
        </div>

        {/* Recent Results */}
        <div>
          <div className="flex items-center mb-8">
            <Calendar className="w-6 h-6 text-blue-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-900">Nedávné výsledky</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentMatches.map((match) => (
              <MatchCard key={match.id} match={match} variant="result" />
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Sezónní statistiky</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">14</div>
              <div className="text-gray-600 font-medium">Výhry</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">4</div>
              <div className="text-gray-600 font-medium">Remízy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">2</div>
              <div className="text-gray-600 font-medium">Prohry</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">46</div>
              <div className="text-gray-600 font-medium">Body</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MatchesSection;