import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

const MatchCard = ({ match, variant = 'upcoming' }) => {
  const isUpcoming = match.homeScore === null && match.awayScore === null;
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('cs-CZ', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short' 
    });
  };

  const getResult = () => {
    if (isUpcoming) return 'VS';
    return `${match.homeScore} : ${match.awayScore}`;
  };

  const getResultColor = () => {
    if (isUpcoming) return 'text-purple-600';
    
    // Assuming NK Opava is our team
    const isHome = match.homeTeam === 'NK Opava';
    const isWin = isHome ? match.homeScore > match.awayScore : match.awayScore > match.homeScore;
    const isDraw = match.homeScore === match.awayScore;
    
    if (isDraw) return 'text-yellow-600';
    return isWin ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg border border-gray-100 card-hover ${
      isUpcoming ? 'ring-2 ring-purple-100' : ''
    }`}>
      <div className="p-6">
        {/* Match Status */}
        <div className="flex justify-between items-center mb-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            isUpcoming 
              ? 'bg-purple-100 text-purple-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {match.league}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            isUpcoming 
              ? 'bg-green-100 text-green-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {isUpcoming ? 'Nadcházející' : 'Ukončeno'}
          </span>
        </div>

        {/* Teams and Score */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1 text-center">
            <h3 className={`font-bold text-lg ${
              match.homeTeam === 'NK Opava' ? 'text-purple-700' : 'text-gray-700'
            }`}>
              {match.homeTeam}
            </h3>
          </div>
          
          <div className="px-4">
            <div className={`text-2xl font-bold ${getResultColor()}`}>
              {getResult()}
            </div>
          </div>
          
          <div className="flex-1 text-center">
            <h3 className={`font-bold text-lg ${
              match.awayTeam === 'NK Opava' ? 'text-purple-700' : 'text-gray-700'
            }`}>
              {match.awayTeam}
            </h3>
          </div>
        </div>

        {/* Match Details */}
        <div className="space-y-3 border-t border-gray-100 pt-4">
          <div className="flex items-center text-gray-600">
            <Calendar className="w-4 h-4 mr-3" />
            <span className="font-medium">{formatDate(match.date)}</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <Clock className="w-4 h-4 mr-3" />
            <span className="font-medium">{match.time}</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-3" />
            <span className="font-medium">{match.venue}</span>
          </div>
        </div>

        {/* Action Button */}
        {isUpcoming && (
          <div className="mt-6">
            <button className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors">
              Přidat do kalendáře
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchCard;