// UPSL NorCal Premier Teams - Real data scraped from premier.upsl.com
export const UPSL_TEAMS = [
    {
        id: 'fc-folsom',
        name: 'FC Folsom',
        shortName: 'FCF',
        location: 'Folsom, CA',
        conference: 'NorCal North',
        logo: '/teams/upsl/fc-folsom.jpg',
        stats: { played: 10, won: 9, drawn: 1, lost: 0, goalsFor: 52, goalsAgainst: 10, points: 28 },
        form: ['W', 'W', 'W', 'D', 'W'],
        founded: 2023
    },
    {
        id: 'project-51o',
        name: 'Project 51O',
        shortName: 'P51',
        location: 'Oakland, CA',
        conference: 'NorCal South',
        logo: '/teams/upsl/project-51o.jpg',
        stats: { played: 10, won: 7, drawn: 1, lost: 2, goalsFor: 26, goalsAgainst: 12, points: 22 },
        form: ['W', 'W', 'L', 'W', 'W'],
        founded: 2022
    },
    {
        id: 'placer-united',
        name: 'Placer United',
        shortName: 'PLU',
        location: 'Rocklin, CA',
        conference: 'NorCal North',
        logo: '/teams/upsl/placer-united.jpg',
        stats: { played: 10, won: 5, drawn: 4, lost: 1, goalsFor: 23, goalsAgainst: 11, points: 19 },
        form: ['D', 'W', 'W', 'D', 'W'],
        founded: 2025
    },
    {
        id: 'acoreano-sport',
        name: 'Acoreano Sport',
        shortName: 'ACO',
        location: 'Hilmar, CA',
        conference: 'NorCal South',
        logo: '/teams/upsl/acoreano-sport.jpg',
        stats: { played: 10, won: 5, drawn: 1, lost: 4, goalsFor: 18, goalsAgainst: 15, points: 16 },
        form: ['W', 'L', 'W', 'D', 'L'],
        founded: 2022
    },
    {
        id: 'east-county-revolution',
        name: 'East County Revolution FC',
        shortName: 'ECR',
        location: 'Brentwood, CA',
        conference: 'NorCal South',
        logo: '/teams/upsl/east-county-revolution.jpg',
        stats: { played: 10, won: 4, drawn: 0, lost: 6, goalsFor: 15, goalsAgainst: 20, points: 12 },
        form: ['L', 'W', 'L', 'W', 'L'],
        founded: 2022
    },
    {
        id: 'selma-fc',
        name: 'Selma Football Club',
        shortName: 'SEL',
        location: 'Selma, CA',
        conference: 'NorCal South',
        logo: '/teams/upsl/selma-fc.jpg',
        stats: { played: 10, won: 4, drawn: 2, lost: 4, goalsFor: 17, goalsAgainst: 18, points: 14 },
        form: ['D', 'W', 'L', 'W', 'D'],
        founded: 2024
    },
    {
        id: 'real-galt',
        name: 'Real Galt FC',
        shortName: 'RGF',
        location: 'Galt, CA',
        conference: 'NorCal North',
        logo: '/teams/upsl/real-galt.jpg',
        stats: { played: 10, won: 3, drawn: 4, lost: 3, goalsFor: 18, goalsAgainst: 16, points: 13 },
        form: ['D', 'W', 'D', 'L', 'D'],
        founded: 2023
    },
    {
        id: 'bay-area-united',
        name: 'Bay Area United FC',
        shortName: 'BAU',
        location: 'Oakland, CA',
        conference: 'NorCal South',
        logo: '/teams/upsl/bay-area-united.jpg',
        stats: { played: 10, won: 2, drawn: 0, lost: 8, goalsFor: 14, goalsAgainst: 30, points: 6 },
        form: ['L', 'L', 'W', 'L', 'L'],
        founded: 2024
    },
    {
        id: 'davis-legacy',
        name: 'Davis Legacy',
        shortName: 'DVL',
        location: 'Davis, CA',
        conference: 'NorCal North',
        logo: '/teams/upsl/davis-legacy.jpg',
        stats: { played: 10, won: 1, drawn: 3, lost: 6, goalsFor: 12, goalsAgainst: 24, points: 6 },
        form: ['L', 'D', 'L', 'D', 'L'],
        founded: 2022
    },
    {
        id: 'sonoma-valley',
        name: 'Sonoma Valley United FC',
        shortName: 'SVU',
        location: 'Sonoma, CA',
        conference: 'NorCal North',
        logo: '/teams/upsl/sonoma-valley.jpg',
        stats: { played: 10, won: 1, drawn: 3, lost: 6, goalsFor: 17, goalsAgainst: 28, points: 6 },
        form: ['D', 'L', 'L', 'D', 'L'],
        founded: 2024
    },
    {
        id: 'valley-559',
        name: 'Valley 559 FC',
        shortName: 'V59',
        location: 'Fresno, CA',
        conference: 'NorCal South',
        logo: '/teams/upsl/valley-559.jpg',
        stats: { played: 10, won: 5, drawn: 2, lost: 3, goalsFor: 20, goalsAgainst: 14, points: 17 },
        form: ['W', 'D', 'W', 'L', 'W'],
        founded: 2022
    },
    {
        id: 'yusa',
        name: 'YUSA',
        shortName: 'YUS',
        location: 'Sacramento, CA',
        conference: 'NorCal North',
        logo: '/teams/upsl/yusa.jpg',
        stats: { played: 10, won: 4, drawn: 3, lost: 3, goalsFor: 19, goalsAgainst: 15, points: 15 },
        form: ['W', 'D', 'W', 'D', 'L'],
        founded: 2025
    }
];

// Sample players for featured display
export const FEATURED_PLAYERS = [
    { id: '1', name: 'Fabio D. Martins', team: 'Acoreano Sport', position: 'CM', goals: 8, rating: 9.2, image: '/teams/upsl/acoreano-sport.jpg', height: "5'10\"", weight: '165 lbs', age: 24, foot: 'Right', matches: 20, minutes: 1750, yellowCards: 2, redCards: 0 },
    { id: '2', name: 'Aleksandr P. Rotaru', team: 'Placer United', position: 'CM', goals: 6, rating: 8.9, image: '/teams/upsl/placer-united.jpg', height: "5'11\"", weight: '170 lbs', age: 26, foot: 'Right', matches: 43, minutes: 3800, yellowCards: 3, redCards: 0 },
    { id: '3', name: 'Colin M. Davey', team: 'Davis Legacy', position: 'CB', goals: 2, rating: 8.5, image: '/teams/upsl/davis-legacy.jpg', height: "6'1\"", weight: '180 lbs', age: 28, foot: 'Right', matches: 24, minutes: 2100, yellowCards: 4, redCards: 0 },
    { id: '4', name: 'Jeremy Siau', team: 'Davis Legacy', position: 'CB', goals: 1, rating: 8.3, image: '/teams/upsl/davis-legacy.jpg', height: "6'0\"", weight: '175 lbs', age: 25, foot: 'Left', matches: 15, minutes: 1300, yellowCards: 2, redCards: 0 },
    { id: '5', name: 'Miguel A. Santos', team: 'Sonoma Valley United FC', position: 'FW', goals: 12, rating: 9.4, image: '/teams/upsl/sonoma-valley.jpg', height: "5'9\"", weight: '160 lbs', age: 22, foot: 'Right', matches: 10, minutes: 880, yellowCards: 1, redCards: 0 },
    { id: '6', name: 'Carlos Mendez', team: 'FC Folsom', position: 'ST', goals: 15, rating: 9.6, image: '/teams/upsl/fc-folsom.jpg', height: "5'11\"", weight: '175 lbs', age: 23, foot: 'Right', matches: 10, minutes: 900, yellowCards: 0, redCards: 0 },
    { id: '7', name: 'David Rodriguez', team: 'Project 51O', position: 'CAM', goals: 9, rating: 9.0, image: '/teams/upsl/project-51o.jpg', height: "5'8\"", weight: '155 lbs', age: 21, foot: 'Left', matches: 10, minutes: 850, yellowCards: 2, redCards: 0 },
    { id: '8', name: 'Luis Garcia', team: 'Real Galt FC', position: 'LW', goals: 7, rating: 8.7, image: '/teams/upsl/real-galt.jpg', height: "5'10\"", weight: '165 lbs', age: 24, foot: 'Right', matches: 10, minutes: 800, yellowCards: 1, redCards: 0 },
    { id: '9', name: 'Marco Torres', team: 'Valley 559 FC', position: 'CDM', goals: 3, rating: 8.4, image: '/teams/upsl/valley-559.jpg', height: "6'0\"", weight: '180 lbs', age: 27, foot: 'Right', matches: 10, minutes: 900, yellowCards: 3, redCards: 0 },
    { id: '10', name: 'Roberto Silva', team: 'East County Revolution FC', position: 'GK', goals: 0, rating: 8.2, image: '/teams/upsl/east-county-revolution.jpg', height: "6'3\"", weight: '195 lbs', age: 29, foot: 'Right', matches: 10, minutes: 900, yellowCards: 0, redCards: 0 },
    { id: '11', name: 'Juan Martinez', team: 'Selma Football Club', position: 'RB', goals: 1, rating: 7.9, image: '/teams/upsl/selma-fc.jpg', height: "5'9\"", weight: '160 lbs', age: 23, foot: 'Right', matches: 10, minutes: 850, yellowCards: 2, redCards: 0 },
    { id: '12', name: 'Pedro Gonzalez', team: 'Bay Area United FC', position: 'LB', goals: 0, rating: 7.6, image: '/teams/upsl/bay-area-united.jpg', height: "5'10\"", weight: '165 lbs', age: 25, foot: 'Left', matches: 10, minutes: 800, yellowCards: 1, redCards: 0 },
    { id: '13', name: 'Alex Fernandez', team: 'YUSA', position: 'RW', goals: 5, rating: 8.1, image: '/teams/upsl/yusa.jpg', height: "5'8\"", weight: '155 lbs', age: 22, foot: 'Right', matches: 10, minutes: 750, yellowCards: 0, redCards: 0 },
    { id: '14', name: 'Javier Lopez', team: 'FC Folsom', position: 'CM', goals: 4, rating: 8.8, image: '/teams/upsl/fc-folsom.jpg', height: "5'11\"", weight: '170 lbs', age: 24, foot: 'Right', matches: 10, minutes: 880, yellowCards: 1, redCards: 0 },
    { id: '15', name: 'Ryan F. Johnson', team: 'Acoreano Sport', position: 'ST', goals: 6, rating: 8.6, image: '/teams/upsl/acoreano-sport.jpg', height: "6'0\"", weight: '175 lbs', age: 23, foot: 'Right', matches: 10, minutes: 820, yellowCards: 0, redCards: 0 },
];

// Schedule data using real teams
export const SCHEDULE_DATA = [
    {
        id: 1,
        date: '2025-01-11',
        dateLabel: 'Sat, Jan 11',
        time: '2:00 PM',
        homeTeam: { name: 'FC Folsom', shortName: 'FCF', logo: '/teams/upsl/fc-folsom.jpg' },
        awayTeam: { name: 'Placer United', shortName: 'PLU', logo: '/teams/upsl/placer-united.jpg' },
        homeScore: null,
        awayScore: null,
        venue: 'Folsom Sports Complex',
        status: 'upcoming'
    },
    {
        id: 2,
        date: '2025-01-11',
        dateLabel: 'Sat, Jan 11',
        time: '4:00 PM',
        homeTeam: { name: 'Project 51O', shortName: 'P51', logo: '/teams/upsl/project-51o.jpg' },
        awayTeam: { name: 'Acoreano Sport', shortName: 'ACO', logo: '/teams/upsl/acoreano-sport.jpg' },
        homeScore: 2,
        awayScore: 1,
        venue: 'Oakland Stadium',
        status: 'live'
    },
    {
        id: 3,
        date: '2025-01-12',
        dateLabel: 'Sun, Jan 12',
        time: '1:00 PM',
        homeTeam: { name: 'Real Galt FC', shortName: 'RGF', logo: '/teams/upsl/real-galt.jpg' },
        awayTeam: { name: 'Davis Legacy', shortName: 'DVL', logo: '/teams/upsl/davis-legacy.jpg' },
        homeScore: null,
        awayScore: null,
        venue: 'Galt Sports Park',
        status: 'upcoming'
    },
    {
        id: 4,
        date: '2025-01-18',
        dateLabel: 'Sat, Jan 18',
        time: '3:00 PM',
        homeTeam: { name: 'Valley 559 FC', shortName: 'V59', logo: '/teams/upsl/valley-559.jpg' },
        awayTeam: { name: 'Selma Football Club', shortName: 'SEL', logo: '/teams/upsl/selma-fc.jpg' },
        homeScore: 3,
        awayScore: 2,
        venue: 'Fresno Regional Sports Complex',
        status: 'completed'
    },
    {
        id: 5,
        date: '2025-01-18',
        dateLabel: 'Sat, Jan 18',
        time: '5:00 PM',
        homeTeam: { name: 'Sonoma Valley United FC', shortName: 'SVU', logo: '/teams/upsl/sonoma-valley.jpg' },
        awayTeam: { name: 'Bay Area United FC', shortName: 'BAU', logo: '/teams/upsl/bay-area-united.jpg' },
        homeScore: 2,
        awayScore: 2,
        venue: 'Sonoma Valley High School',
        status: 'completed'
    },
    {
        id: 6,
        date: '2025-01-19',
        dateLabel: 'Sun, Jan 19',
        time: '2:00 PM',
        homeTeam: { name: 'YUSA', shortName: 'YUS', logo: '/teams/upsl/yusa.jpg' },
        awayTeam: { name: 'East County Revolution FC', shortName: 'ECR', logo: '/teams/upsl/east-county-revolution.jpg' },
        homeScore: null,
        awayScore: null,
        venue: 'Sacramento Sports Complex',
        status: 'upcoming'
    }
];

// Helper to get sorted standings
export const getStandings = () => {
    return [...UPSL_TEAMS].sort((a, b) => {
        if (b.stats.points !== a.stats.points) return b.stats.points - a.stats.points;
        const gdA = a.stats.goalsFor - a.stats.goalsAgainst;
        const gdB = b.stats.goalsFor - b.stats.goalsAgainst;
        return gdB - gdA;
    });
};

// Legacy exports for backward compatibility
export const MOCK_TEAMS = UPSL_TEAMS.map((team, idx) => ({
    id: team.id,
    name: team.name,
    ageGroup: 'Premier',
    stats: team.stats
}));

export const MOCK_PLAYERS = FEATURED_PLAYERS;
