import React from 'react';
import { leagueTable } from '../data/mockData';
import { Trophy, TrendingUp } from 'lucide-react';

const LeagueTable = () => {
  const getPositionColor = (rank) => {
    if (rank === 1) return 'text-yellow-600';
    if (rank <= 3) return 'text-green-600';
    if (rank <= 6) return 'text-blue-600';
    return 'text-gray-600';
  };

  const getRowBackground = (teamName) => {
    return teamName === 'NK Opava' 
      ? 'bg-purple-50 border-purple-200' 
      : 'bg-white hover:bg-gray-50';
  };

  return (
    <section id="league" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Trophy className="w-8 h-8 text-purple-600 mr-3" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Tabulka 1. ligy</h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Aktuální postavení týmů v nejvyšší české soutěži
          </p>
        </div>

        {/* Current Position Highlight */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 mb-8 text-white">
          <div className="text-center">
            <div className="flex items-center justify-center mb-3">
              <TrendingUp className="w-8 h-8 mr-3" />
              <h3 className="text-2xl font-bold">Aktuální pozice NK Opava</h3>
            </div>
            <div className="text-6xl font-bold mb-2">2.</div>
            <p className="text-xl text-purple-100">místo v tabulce</p>
            <p className="text-purple-200 mt-2">46 bodů z 20 zápasů</p>
          </div>
        </div>

        {/* League Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Pozice</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tým</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Z</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">V</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">R</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">P</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Body</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {leagueTable.map((team) => (
                  <tr key={team.id} className={`${getRowBackground(team.teamName)} transition-colors`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className={`text-xl font-bold ${getPositionColor(team.rank)}`}>
                          {team.rank}
                        </span>
                        {team.rank === 1 && <Trophy className="w-5 h-5 text-yellow-500 ml-2" />}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`font-semibold ${
                        team.teamName === 'NK Opava' ? 'text-purple-700' : 'text-gray-900'
                      }`}>
                        {team.teamName}
                        {team.teamName === 'NK Opava' && (
                          <span className="ml-2 text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                            NÁŠ TÝM
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-gray-900">
                      {team.played}
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-green-600">
                      {team.wins}
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-yellow-600">
                      {team.draws}
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-red-600">
                      {team.losses}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-xl font-bold text-gray-900">{team.points}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* League Info */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            Z = Zápasy, V = Výhry, R = Remízy, P = Prohry
          </p>
          <p className="text-xs mt-2">
            Aktualizováno: {new Date().toLocaleDateString('cs-CZ')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeagueTable;