import React from 'react';
import { teamInfo } from '../data/mockData';
import { Trophy, Users, Calendar } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen gradient-bg flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <div className="animate-fade-in">
          {/* Club Logo */}
          <div className="mb-8">
            <img 
              src={teamInfo.logoUrl} 
              alt={teamInfo.name}
              className="w-32 h-32 mx-auto rounded-full border-4 border-white shadow-2xl"
            />
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Opava Lions Hub
          </h1>
          
          <p className="text-xl md:text-2xl text-purple-100 mb-4 font-medium">
            Your All-In-One Hub for Nohejbalový Klub Opava
          </p>
          
          <p className="text-lg md:text-xl text-purple-200 mb-12 max-w-3xl mx-auto leading-relaxed">
            {teamInfo.description}
          </p>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Trophy className="w-8 h-8 text-yellow-300 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-2">2. místo</h3>
              <p className="text-purple-100">1. liga pozice</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Users className="w-8 h-8 text-blue-300 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-2">15+</h3>
              <p className="text-purple-100">Aktivních hráčů</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Calendar className="w-8 h-8 text-green-300 mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-white mb-2">35+</h3>
              <p className="text-purple-100">Let tradice</p>
            </div>
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => document.querySelector('#players').scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-purple-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-50 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Poznejte náš tým
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;