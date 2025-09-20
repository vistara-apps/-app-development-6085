export const teamInfo = {
  id: 1,
  name: "Nohejbalový Klub Opava",
  logoUrl: "https://images.unsplash.com/photo-1587385789097-0197a7fbd179?w=200&h=200&fit=crop&crop=center",
  description: "Profesionální nohejbalový klub z Opavy soutěžící v 1. lize České republiky.",
  history: "Založen v roce 1985, klub má bohatou tradici a dlouholetou historii úspěchů v českém nohejbalu.",
  achievements: [
    "Vítěz 1. ligy 2019",
    "Finalista Českého poháru 2020",
    "3× účast v evropských pohárech"
  ]
};

export const players = [
  {
    id: 1,
    name: "Tomáš Novák",
    position: "Útočník",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face",
    bio: "Zkušený útočník s 15letou kariérou v nohejbalu.",
    achievements: ["Nejlepší střelec sezóny 2022", "Reprezentant ČR"]
  },
  {
    id: 2,
    name: "Jan Svoboda",
    position: "Obránce",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop&crop=face",
    bio: "Spolehlivý obránce a kapitán týmu.",
    achievements: ["Kapitán roku 2021", "100+ zápasů za klub"]
  },
  {
    id: 3,
    name: "Petr Dvořák",
    position: "Univerzál",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop&crop=face",
    bio: "Mladý talent s velkým potenciálem.",
    achievements: ["Objev roku 2023", "Nejlepší mladý hráč"]
  },
  {
    id: 4,
    name: "Pavel Horák",
    position: "Brankář",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop&crop=face",
    bio: "Zkušený brankář s výbornými reflexy.",
    achievements: ["Nejméně inkasovaných gólů 2022", "10+ let v klubu"]
  }
];

export const matches = [
  {
    id: 1,
    date: "2024-01-15",
    time: "18:00",
    venue: "Sportovní hala Opava",
    homeTeam: "NK Opava",
    awayTeam: "TJ Ostrava",
    homeScore: 3,
    awayScore: 1,
    league: "1. liga"
  },
  {
    id: 2,
    date: "2024-01-22",
    time: "17:30",
    venue: "Hala Brno",
    homeTeam: "SK Brno",
    awayTeam: "NK Opava",
    homeScore: 2,
    awayScore: 2,
    league: "1. liga"
  },
  {
    id: 3,
    date: "2024-01-29",
    time: "19:00",
    venue: "Sportovní hala Opava",
    homeTeam: "NK Opava",
    awayTeam: "Sparta Praha",
    homeScore: null,
    awayScore: null,
    league: "1. liga"
  },
  {
    id: 4,
    date: "2024-02-05",
    time: "18:30",
    venue: "Hala Plzeň",
    homeTeam: "FC Plzeň",
    awayTeam: "NK Opava",
    homeScore: null,
    awayScore: null,
    league: "1. liga"
  }
];

export const leagueTable = [
  {
    id: 1,
    rank: 1,
    teamName: "Sparta Praha",
    played: 20,
    wins: 16,
    draws: 3,
    losses: 1,
    points: 51
  },
  {
    id: 2,
    rank: 2,
    teamName: "NK Opava",
    played: 20,
    wins: 14,
    draws: 4,
    losses: 2,
    points: 46
  },
  {
    id: 3,
    rank: 3,
    teamName: "TJ Ostrava",
    played: 20,
    wins: 12,
    draws: 5,
    losses: 3,
    points: 41
  },
  {
    id: 4,
    rank: 4,
    teamName: "SK Brno",
    played: 20,
    wins: 10,
    draws: 6,
    losses: 4,
    points: 36
  },
  {
    id: 5,
    rank: 5,
    teamName: "FC Plzeň",
    played: 20,
    wins: 8,
    draws: 4,
    losses: 8,
    points: 28
  }
];

export const sponsors = [
  {
    id: 1,
    name: "TechnoSport",
    logoUrl: "https://images.unsplash.com/photo-1599305445631-a75860d0dce0?w=200&h=100&fit=crop",
    websiteUrl: "https://technosport.cz"
  },
  {
    id: 2,
    name: "Opava Motors",
    logoUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=100&fit=crop",
    websiteUrl: "https://opavamotors.cz"
  },
  {
    id: 3,
    name: "Fitness Plus",
    logoUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=100&fit=crop",
    websiteUrl: "https://fitnessplus.cz"
  },
  {
    id: 4,
    name: "Local Bank",
    logoUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=100&fit=crop",
    websiteUrl: "https://localbank.cz"
  }
];