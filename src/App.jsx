import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import PlayersSection from './components/PlayersSection';
import MatchesSection from './components/MatchesSection';
import LeagueTable from './components/LeagueTable';
import SponsorsSection from './components/SponsorsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main>
        <HeroSection />
        <PlayersSection />
        <MatchesSection />
        <LeagueTable />
        <SponsorsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;