import React, { createContext, useState, useContext, useEffect } from 'react';
// Fix: Corrected import paths for types and constants.
import { User, League, Sponsor, Region, Club } from '../types';
import { CLUBS, LEAGUES, LEAGUE_STANDINGS, REGIONS } from '../constants';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  user: User | null;
  login: (email: string, userType: 'club' | 'league' | 'journo' | 'site') => void;
  signup: (name: string, email: string, password?: string) => void;
  logout: () => void;
  registerLeague: (leagueDetails: Omit<League, 'id' | 'sponsors'>, email: string, sponsors: Sponsor[], newRegionName?: string) => void;
  registerClub: (clubName: string, email: string, password?: string) => void;
  registerPhotojournalist: (name: string, email: string, password?: string) => void;
  updateSubscription: (tier: 'fan' | 'pro') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('bolavision_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('bolavision_user');
    }
  }, []);
  
  const updateUser = (newUser: User) => {
    localStorage.setItem('bolavision_user', JSON.stringify(newUser));
    setUser(newUser);
  };
  
  const updateSubscription = (tier: 'fan' | 'pro') => {
      if (user) {
          const updatedUser = { ...user, subscriptionTier: tier };
          updateUser(updatedUser);
      }
  };


  /**
   * Logs in a user. For this mock application, it creates a user object
   * with a 'club_admin', 'league_admin', or 'photo_journo' role based on the selected userType.
   * This role is then stored in localStorage and the application state.
   * @param email The user's email.
   * @param userType The type of admin logging in, which determines the user's role.
   */
  const login = (email: string, userType: 'club' | 'league' | 'journo' | 'site') => {
    let mockUser: User;

    if (userType === 'league') {
      // Assign the 'league_admin' role for league users.
      const mockLeague = LEAGUES[0]; // Eswatini Premier League
      mockUser = {
        id: 2,
        email: email,
        role: 'league_admin',
        leagueId: mockLeague.id,
        leagueName: mockLeague.name,
        subscriptionTier: 'none',
      };
    } else if (userType === 'journo') {
       mockUser = {
        id: 3,
        email: email,
        role: 'photo_journo',
        name: 'Sipho Ndlovu', // Matches author in constants
        subscriptionTier: 'pro', // Pro user to showcase features
      };
    } else if (userType === 'site') {
        mockUser = {
            id: 4,
            email: email,
            role: 'site_admin',
            name: 'BolaVision Admin',
            subscriptionTier: 'pro', // Site admins have full access
        };
    } else {
      // Assign the 'club_admin' role for club users.
      const mockClub = CLUBS[0];
      mockUser = {
        id: 1,
        email: email,
        role: 'club_admin',
        clubId: mockClub.id,
        clubName: mockClub.name,
        subscriptionTier: 'none',
      };
    }
    
    updateUser(mockUser);
    navigate('/dashboard');
  };

  const signup = (name: string, email: string, password?: string) => {
    // Password is not used in this mock, but included for form completeness
    const newUser: User = {
        id: Math.random(),
        email: email,
        name: name,
        role: 'fan',
        subscriptionTier: 'none',
    };
    updateUser(newUser);
    navigate('/dashboard');
  };

  /**
   * Registers a new league and creates a corresponding league admin user.
   * The new user is automatically and correctly assigned the 'league_admin' role.
   * @param leagueDetails Details of the new league.
   * @param email The admin's email.
   * @param sponsors List of league sponsors.
   * @param newRegionName Optional name for a new region to be created.
   */
  const registerLeague = (leagueDetails: Omit<League, 'id' | 'sponsors'>, email: string, sponsors: Sponsor[], newRegionName?: string) => {
    let regionIdForNewLeague: number | undefined = leagueDetails.regionId;

    if (newRegionName && newRegionName.trim() !== '' && leagueDetails.country) {
        const newRegionId = Math.max(...REGIONS.map(r => r.id), 0) + 1;
        const newRegion: Region = {
            id: newRegionId,
            name: newRegionName.trim(),
            country: leagueDetails.country,
        };
        REGIONS.push(newRegion);
        regionIdForNewLeague = newRegionId;
    }


    const newLeagueId = Math.max(...LEAGUES.map(l => l.id)) + 1;
    const newLeague: League = {
        id: newLeagueId,
        name: leagueDetails.name,
        country: leagueDetails.country,
        regionId: regionIdForNewLeague,
        sponsors
    };
    LEAGUES.push(newLeague);

    // Add an empty standings entry for the new league
    LEAGUE_STANDINGS.push({
        leagueId: newLeagueId,
        leagueName: newLeague.name,
        standings: []
    });

    const newUser: User = {
        id: Math.random(), // Simple ID generation for mock
        email,
        role: 'league_admin',
        leagueId: newLeagueId,
        leagueName: newLeague.name,
        subscriptionTier: 'none',
    };

    updateUser(newUser);
    navigate('/dashboard', { state: { newLeagueId } });
  };
  
  const registerClub = (clubName: string, email: string, password?: string) => {
    const newClubId = Math.max(...CLUBS.map(c => c.id)) + 1;
    const newClub: Club = {
        id: newClubId,
        name: clubName,
        logoUrl: `https://picsum.photos/seed/${clubName.replace(/\s+/g, '-')}/48.svg`
    };
    CLUBS.push(newClub);

    const newUser: User = {
        id: Math.random(),
        email,
        role: 'club_admin',
        clubId: newClubId,
        clubName: clubName,
        subscriptionTier: 'none',
    };
    updateUser(newUser);
    navigate('/dashboard');
  };

  const registerPhotojournalist = (name: string, email: string, password?: string) => {
      const newUser: User = {
          id: Math.random(),
          email,
          role: 'photo_journo',
          name: name,
          subscriptionTier: 'none',
      };
      updateUser(newUser);
      navigate('/dashboard');
  };


  const logout = () => {
    localStorage.removeItem('bolavision_user');
    setUser(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, registerLeague, updateSubscription, registerClub, registerPhotojournalist }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};