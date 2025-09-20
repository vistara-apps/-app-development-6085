import React, { useState } from 'react';
import { Trophy, User } from 'lucide-react';

const PlayerCard = ({ player, variant = 'imageTop' }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const PlayerModal = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-3xl font-bold text-gray-900">{player.name}</h2>
            <button 
              onClick={() => setShowModal(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              ✕
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <img 
                src={player.photoUrl} 
                alt={player.name}
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>
            
            <div>
              <div className="bg-purple-50 rounded-xl p-4 mb-4">
                <h3 className="font-semibold text-purple-800 mb-2">Pozice</h3>
                <p className="text-purple-600">{player.position}</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <h3 className="font-semibold text-gray-800 mb-2">O hráči</h3>
                <p className="text-gray-600">{player.bio}</p>
              </div>
              
              <div className="bg-yellow-50 rounded-xl p-4">
                <h3 className="font-semibold text-yellow-800 mb-3 flex items-center">
                  <Trophy className="w-5 h-5 mr-2" />
                  Úspěchy
                </h3>
                <ul className="space-y-2">
                  {player.achievements.map((achievement, index) => (
                    <li key={index} className="text-yellow-700 flex items-center">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (variant === 'imageLeft') {
    return (
      <>
        <div className="bg-white rounded-2xl shadow-lg card-hover cursor-pointer border border-gray-100" onClick={() => setShowModal(true)}>
          <div className="grid md:grid-cols-3 gap-4 p-6">
            <div className="md:col-span-1">
              <div className="relative">
                {!imageLoaded && (
                  <div className="w-full h-32 bg-gray-200 rounded-xl animate-pulse flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <img 
                  src={player.photoUrl} 
                  alt={player.name}
                  className={`w-full h-32 object-cover rounded-xl ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={handleImageLoad}
                />
              </div>
            </div>
            
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{player.name}</h3>
              <p className="text-purple-600 font-medium mb-3">{player.position}</p>
              <p className="text-gray-600 text-sm line-clamp-2">{player.bio}</p>
            </div>
          </div>
        </div>
        {showModal && <PlayerModal />}
      </>
    );
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg card-hover cursor-pointer border border-gray-100" onClick={() => setShowModal(true)}>
        <div className="p-6">
          <div className="relative mb-4">
            {!imageLoaded && (
              <div className="w-full h-64 bg-gray-200 rounded-xl animate-pulse flex items-center justify-center">
                <User className="w-12 h-12 text-gray-400" />
              </div>
            )}
            <img 
              src={player.photoUrl} 
              alt={player.name}
              className={`w-full h-64 object-cover rounded-xl ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={handleImageLoad}
            />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">{player.name}</h3>
          <p className="text-purple-600 font-medium mb-3">{player.position}</p>
          <p className="text-gray-600 text-sm mb-4">{player.bio}</p>
          
          <div className="flex items-center text-sm text-gray-500">
            <Trophy className="w-4 h-4 mr-1" />
            <span>{player.achievements.length} úspěchy</span>
          </div>
        </div>
      </div>
      {showModal && <PlayerModal />}
    </>
  );
};

export default PlayerCard;