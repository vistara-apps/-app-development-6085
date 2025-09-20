import React from 'react';
import PlayerCard from './PlayerCard';
import { players } from '../data/mockData';
import { Users } from 'lucide-react';

const PlayersSection = () => {
  return (
    <section id="players" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-purple-600 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Náš tým</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Poznejte hráče, kteří reprezentují barvy Nohejbalového klubu Opava v nejvyšší soutěži
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {players.map((player) => (
            <PlayerCard key={player.id} player={player} variant="imageTop" />
          ))}
        </div>

        {/* Team Stats */}
        <div className="mt-16 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Týmové statistiky</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{players.length}</div>
              <div className="text-gray-600 font-medium">Hráči</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {players.reduce((acc, player) => acc + player.achievements.length, 0)}
              </div>
              <div className="text-gray-600 font-medium">Celkem úspěchů</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">15+</div>
              <div className="text-gray-600 font-medium">Let zkušeností</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">100+</div>
              <div className="text-gray-600 font-medium">Odehraných zápasů</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlayersSection;