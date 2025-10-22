// Fix: Removed self-import of User which caused a conflict.
export interface User {
  id: number;
  email: string;
  /** The role of the user, determining their permissions and dashboard view. */
  role: 'club_admin' | 'league_admin' | 'photo_journo' | 'site_admin' | 'fan';
  clubId?: number; // Optional: only for club admins
  clubName?: string; // Optional: only for club admins
  leagueId?: number; // Optional: only for league admins
  leagueName?: string; // Optional: only for league admins
  name?: string; // Optional: for photo journos, site admins, and fans
  subscriptionTier?: 'none' | 'fan' | 'pro';
}

export interface PlayerSeasonStats {
  season: string;
  matches: number;
  goals: number;
  assists: number;
  shots: number;
  shotsOnTarget: number;
  yellowCards: number;
  redCards: number;
  tackles: number;
  interceptions: number;
}

export interface Player {
  id: number;
  name: string;
  position: 'GK' | 'DEF' | 'MID' | 'FWD';
  number: number;
  imageUrl: string;
  dateOfBirth: string; // YYYY-MM-DD
  nationality: string;
  height: number; // in cm
  bio: string;
  seasonStats: PlayerSeasonStats[];
  votes: number;
}

export interface Achievement {
  year: string;
  title: string;
  description?: string;
}

export interface Club {
  id: number;
  name: string;
  logoUrl: string;
  subscriptionTier?: 'free' | 'pro';
}

export interface Team {
  id: number;
  name: string;
  logoUrl: string;
  leagueId: number;
  clubId?: number;
  division?: string;
  players: Player[];
  stadium: string;
  city: string;
  isPlaceholder?: boolean;
  achievements?: Achievement[];
  aliases?: string[];
  affiliateLinks?: { category: string; title: string; url: string; }[];
}

export interface Match {
  id: number;
  homeTeam: Pick<Team, 'id' | 'name' | 'logoUrl' | 'players' | 'isPlaceholder' | 'clubId'>;
  awayTeam: Pick<Team, 'id' | 'name' | 'logoUrl' | 'players' | 'isPlaceholder' | 'clubId'>;
  homeScore?: number;
  awayScore?: number;
  status: 'UPCOMING' | 'LIVE' | 'FINISHED';
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  leagueId: number;
  manOfTheMatchPlayerId?: number;
  tournamentId?: number;
  nextMatchId?: number | null;
}

export interface Highlight {
  id: number;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
  homeTeamId?: number;
  awayTeamId?: number;
}

export interface Author {
  id: number;
  name: string;
  bio: string;
  profileUrl: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
  };
  isPro?: boolean;
  bannerImageUrl?: string;
  user: User;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  imageUrl: string;
  category: string;
  content: string;
  isSponsored?: boolean;
  sponsor?: Sponsor;
  authorId: number;
  analytics?: {
    views: number;
    reads: number;
    engagement: number; // likes, shares, etc.
    viewsByDay: { date: string, count: number }[];
  };
  affiliateLinks?: {
    title: string;
    url: string;
    imageUrl: string;
  }[];
}

export interface Standing {
  rank: number;
  team: Pick<Team, 'id' | 'name' | 'logoUrl'>;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  points: number;
}

export interface LeagueStandings {
  leagueId: number;
  leagueName: string;
  standings: Standing[];
}

export interface Sponsor {
  name: string;
  logoUrl: string;
}

export interface League {
  id: number;
  name: string;
  country: string;
  regionId?: number;
  sponsors?: Sponsor[];
  isInternational?: boolean;
}

export interface Region {
  id: number;
  name: string;
  country: string;
}

export interface PlayerOfTheWeekNominee {
    playerId: number;
    weeklySummary: string;
    votes: number;
}

export interface PlayerOfTheWeekLeagueNominees {
    leagueId: number;
    nominees: PlayerOfTheWeekNominee[];
}

export interface MatchPhoto {
    id: number;
    matchId: number;
    imageUrl: string;
    caption: string;
    photographerName: string;
}

// New types for Tournaments
export type TournamentType = 'League' | 'Knockout';

export interface TournamentRound {
  name: string;
  matches: Match[];
}

export interface Tournament {
  id: number;
  name: string;
  type: TournamentType;
  teams: Team[];
  rounds?: TournamentRound[]; // Only for 'Knockout'
  leagueId?: number; // For linking to a league page
  sponsors?: Sponsor[];
}

// New types for Deep Linking
export interface DeepLinkTeam {
  name: string;
  logoUrl: string;
}

export interface DeepLinkMatchData {
  id: number;
  homeTeam: DeepLinkTeam;
  awayTeam: DeepLinkTeam;
  leagueName: string;
  date: string;
  time: string;
  broadcastType: 'main' | 'fan';
}

export interface Ad {
  id: number;
  advertiser: string;
  imageUrl: string;
  linkUrl: string;
  type: 'banner-lg' | 'banner-md' | 'banner-sm';
}

export type MatchEventType = 'goal' | 'yellow_card' | 'red_card' | 'substitution';

export interface MatchEvent {
  id: number;
  matchId: number;
  minute: number;
  type: MatchEventType;
  teamId: number;
  playerId: number;
  // Optional for substitutions
  playerInId?: number;
  playerOutId?: number;
}