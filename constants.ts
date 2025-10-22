import { Player, Team, Match, Highlight, Article, LeagueStandings, League, Region, Club, PlayerOfTheWeekLeagueNominees, MatchPhoto, Tournament, Author, User, Ad, MatchEvent } from './types';

export const REGIONS: Region[] = [
    { id: 1, name: 'Hhohho', country: 'Eswatini'},
    { id: 2, name: 'Gauteng', country: 'South Africa'},
];

export let LEAGUES: League[] = [
    { id: 1, name: 'Premier League', country: 'Eswatini', sponsors: [{ name: 'Eswatini Mobile', logoUrl: 'https://picsum.photos/seed/eswatini-mobile/200/100' }, { name: 'Build It', logoUrl: 'https://picsum.photos/seed/buildit/200/100' }] },
    { id: 2, name: 'First Division', country: 'Eswatini', regionId: 1 },
    { id: 3, name: 'DStv Premiership', country: 'South Africa', sponsors: [{ name: 'DStv', logoUrl: 'https://picsum.photos/seed/dstv/200/100' }, { name: 'Betway', logoUrl: 'https://picsum.photos/seed/betway/200/100' }] },
    { id: 4, name: 'Gauteng Development League', country: 'South Africa', regionId: 2 },
    { id: 5, name: 'CAF Champions League', country: 'Africa' },
];

export const CLUBS: Club[] = [
    { id: 1, name: 'Mbabane Swallows FC', logoUrl: 'https://picsum.photos/seed/swallows/48.svg', subscriptionTier: 'free' },
    { id: 2, name: 'Manzini Wanderers FC', logoUrl: 'https://picsum.photos/seed/wanderers/48.svg', subscriptionTier: 'free' },
    { id: 3, name: 'Kaizer Chiefs FC', logoUrl: 'https://picsum.photos/seed/chiefs/48.svg', subscriptionTier: 'pro' },
    { id: 4, name: 'Mamelodi Sundowns FC', logoUrl: 'https://picsum.photos/seed/sundowns/48.svg', subscriptionTier: 'free' },
    { id: 5, name: 'Young Buffaloes FC', logoUrl: 'https://picsum.photos/seed/buffaloes/48.svg', subscriptionTier: 'free' },
    { id: 6, name: 'Orlando Pirates FC', logoUrl: 'https://picsum.photos/seed/pirates/48.svg', subscriptionTier: 'free' },
    { id: 7, name: 'Green Mamba FC', logoUrl: 'https://picsum.photos/seed/mamba/48.svg', subscriptionTier: 'free' },
    { id: 8, name: 'SuperSport United FC', logoUrl: 'https://picsum.photos/seed/supersport/48.svg', subscriptionTier: 'free' },
];

const PLAYERS_TEAM1: Player[] = [
  { id: 1, name: 'Banele Dlamini', position: 'GK', number: 1, imageUrl: 'https://picsum.photos/seed/p1/200', dateOfBirth: '1995-03-15', nationality: 'Eswatini', height: 188, bio: 'A commanding goalkeeper known for his sharp reflexes.', seasonStats: [{ season: '2023/2024', matches: 25, goals: 0, assists: 0, shots: 0, shotsOnTarget: 0, yellowCards: 2, redCards: 0, tackles: 5, interceptions: 10 }], votes: 15 },
  { id: 2, name: 'Sipho Mamba', position: 'DEF', number: 4, imageUrl: 'https://picsum.photos/seed/p2/200', dateOfBirth: '1993-07-22', nationality: 'Eswatini', height: 182, bio: 'A rock-solid defender with great leadership skills.', seasonStats: [{ season: '2023/2024', matches: 28, goals: 2, assists: 1, shots: 10, shotsOnTarget: 4, yellowCards: 5, redCards: 1, tackles: 60, interceptions: 45 }], votes: 40 },
  { id: 3, name: 'Thabo Gamedze', position: 'MID', number: 8, imageUrl: 'https://picsum.photos/seed/p3/200', dateOfBirth: '1998-11-05', nationality: 'Eswatini', height: 175, bio: 'A creative midfielder with excellent passing range.', seasonStats: [{ season: '2023/2024', matches: 30, goals: 7, assists: 12, shots: 40, shotsOnTarget: 25, yellowCards: 3, redCards: 0, tackles: 35, interceptions: 30 }], votes: 80 },
  { id: 4, name: 'Menzi Dlamini', position: 'FWD', number: 10, imageUrl: 'https://picsum.photos/seed/p4/200', dateOfBirth: '1997-01-30', nationality: 'Eswatini', height: 179, bio: 'A clinical finisher with pace to burn.', seasonStats: [{ season: '2023/2024', matches: 29, goals: 18, assists: 5, shots: 70, shotsOnTarget: 45, yellowCards: 4, redCards: 0, tackles: 15, interceptions: 10 }], votes: 2157 },
];

const PLAYERS_TEAM2: Player[] = [
  { id: 5, name: 'Linda Mkhonta', position: 'GK', number: 1, imageUrl: 'https://picsum.photos/seed/p5/200', dateOfBirth: '1996-02-10', nationality: 'Eswatini', height: 190, bio: 'Tall and agile, a great shot-stopper.', seasonStats: [{ season: '2023/2024', matches: 26, goals: 0, assists: 0, shots: 0, shotsOnTarget: 0, yellowCards: 1, redCards: 0, tackles: 3, interceptions: 12 }], votes: 25 },
  { id: 6, name: 'Musa Zwane', position: 'MID', number: 6, imageUrl: 'https://picsum.photos/seed/p6/200', dateOfBirth: '1994-05-18', nationality: 'Eswatini', height: 178, bio: 'A workhorse in midfield, covers every blade of grass.', seasonStats: [{ season: '2023/2024', matches: 28, goals: 4, assists: 8, shots: 35, shotsOnTarget: 20, yellowCards: 6, redCards: 0, tackles: 55, interceptions: 50 }], votes: 60 },
  { id: 7, name: 'Felix Badenhorst', position: 'FWD', number: 11, imageUrl: 'https://picsum.photos/seed/p7/200', dateOfBirth: '1989-06-12', nationality: 'Eswatini', height: 183, bio: 'Veteran striker with a nose for goal.', seasonStats: [{ season: '2023/2024', matches: 27, goals: 15, assists: 7, shots: 65, shotsOnTarget: 40, yellowCards: 3, redCards: 0, tackles: 12, interceptions: 8 }], votes: 1530 },
];

const PLAYERS_TEAM3: Player[] = [
  { id: 8, name: 'Themba Zulu', position: 'DEF', number: 5, imageUrl: 'https://picsum.photos/seed/p8/200', dateOfBirth: '1992-09-01', nationality: 'South Africa', height: 185, bio: 'Experienced center-back, strong in the air.', seasonStats: [{ season: '2023/2024', matches: 24, goals: 1, assists: 0, shots: 5, shotsOnTarget: 2, yellowCards: 7, redCards: 0, tackles: 50, interceptions: 40 }], votes: 55 },
  { id: 9, name: 'Lethabo Mokoena', position: 'MID', number: 10, imageUrl: 'https://picsum.photos/seed/p9/200', dateOfBirth: '2000-04-12', nationality: 'South Africa', height: 172, bio: 'A skillful playmaker with a bright future.', seasonStats: [{ season: '2023/2024', matches: 29, goals: 9, assists: 15, shots: 50, shotsOnTarget: 30, yellowCards: 2, redCards: 0, tackles: 30, interceptions: 25 }], votes: 1843 },
];

const PLAYERS_TEAM4: Player[] = [
    { id: 10, name: 'Katlego Mphela', position: 'FWD', number: 9, imageUrl: 'https://picsum.photos/seed/p10/200', dateOfBirth: '1984-11-29', nationality: 'South Africa', height: 183, bio: 'Legendary striker known for his powerful shots.', seasonStats: [{ season: '2023/2024', matches: 20, goals: 12, assists: 4, shots: 55, shotsOnTarget: 35, yellowCards: 1, redCards: 0, tackles: 10, interceptions: 5 }], votes: 980 },
];

export let TEAMS: Team[] = [
  { id: 1, name: 'Mbabane Swallows', logoUrl: 'https://picsum.photos/seed/swallows/48.svg', leagueId: 1, clubId: 1, division: 'Senior', players: PLAYERS_TEAM1, stadium: 'Somhlolo National Stadium', city: 'Mbabane', achievements: [
      { year: '2018', title: 'Eswatini Premier League Champions' },
      { year: '2017', title: 'Eswatini Premier League Champions' },
      { year: '2013', title: 'Swazi Bank Cup Winners' },
      { year: '2009', title: 'Eswatini Premier League Champions' },
    ],
    aliases: ['Swallows'],
    affiliateLinks: [],
  },
  { id: 2, name: 'Manzini Wanderers', logoUrl: 'https://picsum.photos/seed/wanderers/48.svg', leagueId: 1, clubId: 2, division: 'Senior', players: PLAYERS_TEAM2, stadium: 'Mavuso Sports Centre', city: 'Manzini', aliases: ['Wanderers'] },
  { id: 3, name: 'Kaizer Chiefs', logoUrl: 'https://picsum.photos/seed/chiefs/48.svg', leagueId: 3, clubId: 3, division: 'Senior', players: PLAYERS_TEAM3, stadium: 'FNB Stadium', city: 'Johannesburg', achievements: [
      { year: '2015', title: 'DStv Premiership Champions' },
      { year: '2014', title: 'MTN 8 Cup Winners' },
      { year: '2013', title: 'Nedbank Cup Winners' },
      { year: '2005', title: 'Coca-Cola Cup Winners' },
    ],
    aliases: ['Chiefs', 'Amakhosi'],
    affiliateLinks: [
        { category: 'Official Store', title: 'Shop Amakhosi Gear', url: '#' },
        { category: 'Academy Enrollment', title: 'Join the KC Youth Academy', url: '#' },
        { category: 'Sponsorships & Partners', title: 'Our Valued Partner: Vodacom', url: '#' },
        { category: 'Sponsorships & Partners', title: 'Official Kit by Nike', url: '#' },
    ],
  },
  { id: 4, name: 'Mamelodi Sundowns', logoUrl: 'https://picsum.photos/seed/sundowns/48.svg', leagueId: 3, clubId: 4, division: 'Senior', players: PLAYERS_TEAM4, stadium: 'Loftus Versfeld Stadium', city: 'Pretoria', aliases: ['Sundowns', 'The Brazilians'] },
  { id: 5, name: 'Kaizer Chiefs U21', logoUrl: 'https://picsum.photos/seed/chiefs/48.svg', leagueId: 4, clubId: 3, division: 'U21', players: [], stadium: 'FNB Stadium', city: 'Johannesburg' },
  { id: 6, name: 'Young Buffaloes', logoUrl: 'https://picsum.photos/seed/buffaloes/48.svg', leagueId: 1, clubId: 5, division: 'Senior', players: [], stadium: 'Mavuso Sports Centre', city: 'Manzini' },
  { id: 7, name: 'Orlando Pirates', logoUrl: 'https://picsum.photos/seed/pirates/48.svg', leagueId: 3, clubId: 6, division: 'Senior', players: [], stadium: 'Orlando Stadium', city: 'Johannesburg', aliases: ['Pirates', 'The Buccaneers'] },
  { id: 8, name: 'Green Mamba', logoUrl: 'https://picsum.photos/seed/mamba/48.svg', leagueId: 1, clubId: 7, division: 'Senior', players: [], stadium: 'Somhlolo National Stadium', city: 'Mbabane' },
  { id: 9, name: 'SuperSport United', logoUrl: 'https://picsum.photos/seed/supersport/48.svg', leagueId: 3, clubId: 8, division: 'Senior', players: [], stadium: 'Lucas Moripe Stadium', city: 'Pretoria', aliases: ['SuperSport Utd', 'Matsatsantsa'] },
];

export let MATCHES: Match[] = [
  { id: 1, homeTeam: TEAMS[0], awayTeam: TEAMS[1], homeScore: 2, awayScore: 1, status: 'FINISHED', date: '2024-07-20', time: '15:00', leagueId: 1, manOfTheMatchPlayerId: 4 },
  { id: 2, homeTeam: TEAMS[2], awayTeam: TEAMS[3], homeScore: 1, awayScore: 1, status: 'FINISHED', date: '2024-07-21', time: '17:30', leagueId: 3, manOfTheMatchPlayerId: 9 },
  { id: 3, homeTeam: TEAMS[0], awayTeam: TEAMS[3], status: 'LIVE', homeScore: 1, awayScore: 0, date: '2024-07-27', time: '19:00', leagueId: 5 },
  { id: 4, homeTeam: TEAMS[1], awayTeam: TEAMS[2], status: 'UPCOMING', date: '2024-08-03', time: '15:00', leagueId: 5 },
  { id: 5, homeTeam: TEAMS[3], awayTeam: TEAMS[0], status: 'UPCOMING', date: '2024-08-04', time: '17:30', leagueId: 3 },
  { id: 6, homeTeam: TEAMS[2], awayTeam: TEAMS[1], status: 'UPCOMING', date: '2024-08-04', time: '20:00', leagueId: 3 },
  
  // Tournament Matches
  // QF
  { id: 101, tournamentId: 1, homeTeam: TEAMS[0], awayTeam: TEAMS[6], homeScore: 3, awayScore: 1, status: 'FINISHED', date: '2024-08-10', time: '15:00', leagueId: 1, nextMatchId: 201 },
  { id: 102, tournamentId: 1, homeTeam: TEAMS[2], awayTeam: TEAMS[8], homeScore: 2, awayScore: 2, status: 'FINISHED', date: '2024-08-10', time: '18:00', leagueId: 3, nextMatchId: 201 }, // Chiefs win on penalties (not modeled, just assume)
  { id: 103, tournamentId: 1, homeTeam: TEAMS[1], awayTeam: TEAMS[7], status: 'UPCOMING', date: '2024-08-11', time: '15:00', leagueId: 1, nextMatchId: 202 },
  { id: 104, tournamentId: 1, homeTeam: TEAMS[3], awayTeam: TEAMS[5], status: 'UPCOMING', date: '2024-08-11', time: '18:00', leagueId: 3, nextMatchId: 202 },
  // SF
  { id: 201, tournamentId: 1, homeTeam: { id: 999, name: 'Winner QF1', logoUrl: '', players: [], isPlaceholder: true }, awayTeam: { id: 998, name: 'Winner QF2', logoUrl: '', players: [], isPlaceholder: true }, status: 'UPCOMING', date: '2024-08-24', time: '18:00', leagueId: 5, nextMatchId: 301 },
  { id: 202, tournamentId: 1, homeTeam: { id: 997, name: 'Winner QF3', logoUrl: '', players: [], isPlaceholder: true }, awayTeam: { id: 996, name: 'Winner QF4', logoUrl: '', players: [], isPlaceholder: true }, status: 'UPCOMING', date: '2024-08-25', time: '18:00', leagueId: 5, nextMatchId: 301 },
  // Final
  { id: 301, tournamentId: 1, homeTeam: { id: 995, name: 'Winner SF1', logoUrl: '', players: [], isPlaceholder: true }, awayTeam: { id: 994, name: 'Winner SF2', logoUrl: '', players: [], isPlaceholder: true }, status: 'UPCOMING', date: '2024-09-14', time: '18:00', leagueId: 5 },
];

export const HIGHLIGHTS: Highlight[] = [
  { id: 1, title: 'Swallows vs Wanderers: Last Minute Winner!', thumbnailUrl: 'https://picsum.photos/seed/h1/400/225', videoUrl: 'https://storage.googleapis.com/aistudio-hosting/history/1721245389476/user/3b3341857ea2262d47d06692290b216b.mp4', homeTeamId: 1, awayTeamId: 2 },
  { id: 2, title: 'Chiefs vs Sundowns: A Derby Classic', thumbnailUrl: 'https://picsum.photos/seed/h2/400/225', videoUrl: 'https://storage.googleapis.com/aistudio-hosting/history/1721245389476/user/8cf544253303683f8472a15c1e9581c7.mp4', homeTeamId: 3, awayTeamId: 4 },
  { id: 3, title: 'Top 5 Goals of the Week', thumbnailUrl: 'https://picsum.photos/seed/h3/400/225', videoUrl: 'https://storage.googleapis.com/aistudio-hosting/history/1721245389476/user/7f8f9e68f309d73d9d30560a0a99c922.mp4' },
  { id: 4, title: 'Amazing Goalkeeper Saves Compilation', thumbnailUrl: 'https://picsum.photos/seed/h4/400/225', videoUrl: 'https://storage.googleapis.com/aistudio-hosting/history/1721245389476/user/32616a9a7a11f268f71f6551b3294c79.mp4' },
];

const MOCK_USER_JOURNO: User = { id: 3, email: 'journo@bolavision.com', role: 'photo_journo', name: 'Sipho Ndlovu', subscriptionTier: 'pro' };

export const AUTHORS: Author[] = [
    { 
        id: 1, 
        name: 'Sipho Ndlovu', 
        bio: 'A seasoned sports journalist with over 15 years of experience covering African football, from grassroots to the CAF Champions League. Sipho specializes in tactical analysis and player development stories.',
        profileUrl: '#',
        isPro: true,
        bannerImageUrl: 'https://picsum.photos/seed/sipho-banner/1200/400',
        socialLinks: {
            twitter: '#',
            linkedin: '#',
        },
        user: MOCK_USER_JOURNO,
    },
];

export let ARTICLES: Article[] = [
  { id: 1, authorId: 1, title: 'Mbabane Swallows Edge Out Rivals in Thrilling Derby', excerpt: 'A last-gasp goal from Menzi Dlamini secured a crucial victory for the Swallows in a match that had everything.', imageUrl: 'https://picsum.photos/seed/a1/400/225', category: 'Match Reports', content: 'The stadium was electric as Mbabane Swallows and Manzini Wanderers clashed in a highly anticipated derby. The first half was a tense affair, with both defenses holding firm. The deadlock was finally broken in the 67th minute by a stunning free-kick from Wanderers\' Felix Badenhorst.\n\nJust when it seemed like the visitors would take the points, Swallows mounted a comeback. Thabo Gamedze equalized in the 85th minute with a clever finish, setting the stage for a dramatic finale. In the dying moments of stoppage time, Menzi Dlamini found himself in the right place at the right time to tap home the winner, sending the home crowd into a frenzy.',
    analytics: { views: 12500, reads: 9800, engagement: 450, viewsByDay: [ {date: '2024-07-21', count: 8000}, {date: '2024-07-22', count: 2500}, {date: '2024-07-23', count: 2000} ] },
  },
  { id: 2, authorId: 1, title: 'The Rise of Young Talent in the DStv Premiership', excerpt: 'This season has seen an explosion of young, exciting players making their mark on one of Africa\'s top leagues.', imageUrl: 'https://picsum.photos/seed/a2/400/225', category: 'Analysis', content: 'From Kaizer Chiefs\' Lethabo Mokoena to other rising stars across the league, the future of South African football looks bright. We take a look at the youngsters who are lighting up the DStv Premiership and what makes them so special.\n\nCoaches are showing more faith in youth, and it\'s paying dividends with dynamic, high-energy performances that are thrilling fans. This new generation is fearless, technically gifted, and ready to challenge the established order.', isSponsored: true, sponsor: { name: 'Betway', logoUrl: 'https://picsum.photos/seed/betway/200/100' },
    analytics: { views: 25000, reads: 18000, engagement: 1200, viewsByDay: [ {date: '2024-07-21', count: 1000}, {date: '2024-07-22', count: 12000}, {date: '2024-07-23', count: 12000} ] },
    affiliateLinks: [
        { title: 'Nike Phantom Football Boots', url: '#', imageUrl: 'https://picsum.photos/seed/boots/100' },
        { title: 'Official DStv Premiership Ball', url: '#', imageUrl: 'https://picsum.photos/seed/ball/100' },
    ]
  },
  { id: 3, authorId: 1, title: 'CAF Champions League: Who Will Be Crowned Kings of Africa?', excerpt: 'As the knockout stages approach, we analyze the top contenders for the continent\'s most prestigious club trophy.', imageUrl: 'https://picsum.photos/seed/a3/400/225', category: 'Previews', content: 'The group stages delivered plenty of drama, and now the real test begins. Teams from across the continent are vying for glory. Can the defending champions hold onto their crown, or will a new powerhouse emerge? We break down the strengths, weaknesses, and key players of the remaining teams in the hunt for the CAF Champions League title.',
    analytics: { views: 8200, reads: 4500, engagement: 320, viewsByDay: [ {date: '2024-07-21', count: 1200}, {date: '2024-07-22', count: 3000}, {date: '2024-07-23', count: 4000} ] },
  },
];

export let LEAGUE_STANDINGS: LeagueStandings[] = [
  {
    leagueId: 1,
    leagueName: 'Eswatini Premier League',
    standings: [
      { rank: 1, team: TEAMS[0], played: 30, wins: 22, draws: 5, losses: 3, points: 71 },
      { rank: 2, team: TEAMS[1], played: 30, wins: 20, draws: 7, losses: 3, points: 67 },
    ]
  },
  {
    leagueId: 3,
    leagueName: 'DStv Premiership',
    standings: [
      { rank: 1, team: TEAMS[3], played: 30, wins: 25, draws: 4, losses: 1, points: 79 },
      { rank: 2, team: TEAMS[2], played: 30, wins: 18, draws: 8, losses: 4, points: 62 },
    ]
  }
];


// Player of the Week Data
export const PLAYER_OF_THE_WEEK_WINNERS: { [leagueId: number]: number } = {
    1: 4, // Eswatini Premier League winner: Menzi Dlamini
    3: 9, // DStv Premiership winner: Lethabo Mokoena
};

export let PLAYER_OF_THE_WEEK_NOMINEES_BY_LEAGUE: PlayerOfTheWeekLeagueNominees[] = [
    {
        leagueId: 1,
        nominees: [
            { playerId: 4, weeklySummary: 'Scored the winning goal in the derby against Manzini Wanderers.', votes: 2157 },
            { playerId: 7, weeklySummary: 'A brilliant hat-trick performance to lead the team to victory.', votes: 1530 },
            { playerId: 2, weeklySummary: 'Kept a clean sheet with several crucial saves.', votes: 890 },
        ]
    },
    {
        leagueId: 3,
        nominees: [
            { playerId: 9, weeklySummary: 'Dominated the midfield with 2 assists and a goal against Mamelodi Sundowns.', votes: 1843 },
            { playerId: 10, weeklySummary: 'Scored a crucial brace to secure a point away from home.', votes: 980 },
        ]
    }
];

export let MATCH_PHOTOS: MatchPhoto[] = [];

export let MATCH_EVENTS: MatchEvent[] = [
    // Match ID 1: Mbabane Swallows (2) vs Manzini Wanderers (1)
    { id: 1, matchId: 1, minute: 28, type: 'yellow_card', teamId: 1, playerId: 2 },
    { id: 2, matchId: 1, minute: 67, type: 'goal', teamId: 2, playerId: 7 },
    { id: 3, matchId: 1, minute: 85, type: 'goal', teamId: 1, playerId: 3 },
    { id: 4, matchId: 1, minute: 92, type: 'goal', teamId: 1, playerId: 4 },

    // Match ID 2: Kaizer Chiefs (1) vs Mamelodi Sundowns (1)
    { id: 5, matchId: 2, minute: 45, type: 'goal', teamId: 3, playerId: 9 },
    { id: 6, matchId: 2, minute: 55, type: 'yellow_card', teamId: 3, playerId: 8 },
    { id: 7, matchId: 2, minute: 78, type: 'goal', teamId: 4, playerId: 10 },
    { id: 8, matchId: 2, minute: 82, type: 'red_card', teamId: 4, playerId: 10 },

    // Match ID 101: Swallows (3) vs Orlando Pirates (1)
    { id: 9, matchId: 101, minute: 15, type: 'goal', teamId: 1, playerId: 4 },
    { id: 10, matchId: 101, minute: 33, type: 'goal', teamId: 1, playerId: 3 },
    { id: 11, matchId: 101, minute: 60, type: 'goal', teamId: 7, playerId: 99 }, // Dummy player for Pirates
    { id: 12, matchId: 101, minute: 75, type: 'goal', teamId: 1, playerId: 4 },

    // Match ID 102: Chiefs (2) vs SuperSport (2)
    { id: 13, matchId: 102, minute: 22, type: 'goal', teamId: 3, playerId: 9 },
    { id: 14, matchId: 102, minute: 40, type: 'goal', teamId: 9, playerId: 98 }, // Dummy player for SuperSport
    { id: 15, matchId: 102, minute: 65, type: 'goal', teamId: 9, playerId: 97 }, // Dummy player for SuperSport
    { id: 16, matchId: 102, minute: 88, type: 'goal', teamId: 3, playerId: 8 },
];

// New Tournaments Data
export let TOURNAMENTS: Tournament[] = [
    {
        id: 1,
        name: 'BolaVision Champions Cup',
        type: 'Knockout',
        teams: [TEAMS[0], TEAMS[1], TEAMS[2], TEAMS[3], TEAMS[5], TEAMS[6], TEAMS[7], TEAMS[8]],
        sponsors: [
            { name: 'Eswatini Mobile', logoUrl: 'https://picsum.photos/seed/eswatini-mobile/200/100' },
            { name: 'DStv', logoUrl: 'https://picsum.photos/seed/dstv/200/100' }
        ],
        rounds: [
            {
                name: 'Quarter-finals',
                matches: MATCHES.filter(m => [101, 102, 103, 104].includes(m.id)),
            },
            {
                name: 'Semi-finals',
                matches: MATCHES.filter(m => [201, 202].includes(m.id)),
            },
            {
                name: 'Final',
                matches: MATCHES.filter(m => [301].includes(m.id)),
            },
        ],
    },
];

// Mock database for active main broadcasts
export let ACTIVE_MAIN_BROADCASTS = new Set<number>([3]);
export let RELINQUISHED_BROADCASTS = new Set<number>();

export const ADS: Ad[] = [
    { id: 1, advertiser: 'BetRight', imageUrl: 'https://picsum.photos/seed/betright-ad/970/250', linkUrl: '#', type: 'banner-lg' },
    { id: 2, advertiser: 'KitConnect', imageUrl: 'https://picsum.photos/seed/kitconnect-ad/728/90', linkUrl: '#', type: 'banner-md' },
    { id: 3, advertiser: 'Local Eats', imageUrl: 'https://picsum.photos/seed/localeats-ad/300/250', linkUrl: '#', type: 'banner-sm' },
];