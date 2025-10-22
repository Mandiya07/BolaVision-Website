import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TEAMS, ARTICLES } from '../constants';
import { Team, Player, Article } from '../types';
import { CloseIcon } from './icons/CloseIcon';
import { SearchIcon } from './icons/SearchIcon';

interface SearchProps {
  onClose: () => void;
}

type AugmentedPlayer = Player & { teamId: number; teamName: string; teamLogoUrl: string };

interface SearchResults {
  teams: Team[];
  players: AugmentedPlayer[];
  articles: Article[];
}

const Search: React.FC<SearchProps> = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults>({ teams: [], players: [], articles: [] });
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Focus the input when the component mounts
    inputRef.current?.focus();

    // Add event listener to close on 'Escape' key press
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults({ teams: [], players: [], articles: [] });
      return;
    }

    const lowerCaseQuery = query.toLowerCase();

    // Search Teams - now includes aliases
    const foundTeams = TEAMS.filter(team =>
      team.name.toLowerCase().includes(lowerCaseQuery) ||
      (team.aliases && team.aliases.some(alias => alias.toLowerCase().includes(lowerCaseQuery)))
    );

    // Search Players
    const allPlayers: AugmentedPlayer[] = TEAMS.flatMap(team =>
      team.players.map(player => ({
        ...player,
        teamId: team.id,
        teamName: team.name,
        teamLogoUrl: team.logoUrl,
      }))
    );
    const foundPlayers = allPlayers.filter(player =>
      player.name.toLowerCase().includes(lowerCaseQuery)
    );

    // Search Articles - now includes excerpt and category
    const foundArticles = ARTICLES.filter(article =>
      article.title.toLowerCase().includes(lowerCaseQuery) ||
      article.excerpt.toLowerCase().includes(lowerCaseQuery) ||
      article.category.toLowerCase().includes(lowerCaseQuery)
    );

    setResults({
      teams: foundTeams.slice(0, 5),
      players: foundPlayers.slice(0, 5),
      articles: foundArticles.slice(0, 5),
    });
  }, [query]);

  const hasResults = results.teams.length > 0 || results.players.length > 0 || results.articles.length > 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex justify-center pt-20 md:pt-32" onClick={onClose}>
      <div className="relative w-full max-w-2xl mx-4" onClick={e => e.stopPropagation()}>
        <form className="relative" onSubmit={handleSearchSubmit}>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for teams, players, or articles..."
            className="w-full bg-bolavision-grey border-2 border-gray-600 text-white rounded-full py-4 pl-14 pr-6 text-lg focus:outline-none focus:ring-2 focus:ring-bolavision-gold focus:border-bolavision-gold"
          />
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400" />
        </form>
        
        {query.length >= 2 && (
          <div className="mt-4 bg-bolavision-grey rounded-lg max-h-[60vh] overflow-y-auto">
            {hasResults ? (
              <>
                {results.teams.length > 0 && (
                  <div>
                    <h3 className="p-4 text-sm font-bold text-gray-400 border-b border-gray-700">TEAMS</h3>
                    <ul>
                      {results.teams.map(team => (
                        <li key={`team-${team.id}`}>
                          <Link to={`/teams/${team.id}`} onClick={onClose} className="flex items-center p-4 space-x-4 hover:bg-black/30">
                            <img src={team.logoUrl} alt={team.name} className="h-10 w-10" onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo/40')} />
                            <span className="font-semibold">{team.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {results.players.length > 0 && (
                  <div>
                    <h3 className="p-4 text-sm font-bold text-gray-400 border-b border-gray-700">PLAYERS</h3>
                    <ul>
                      {results.players.map(player => (
                        <li key={`player-${player.id}`}>
                          <Link to={`/players/${player.id}`} onClick={onClose} className="flex items-center p-4 space-x-4 hover:bg-black/30">
                            <img src={player.imageUrl} alt={player.name} className="h-10 w-10 rounded-full object-cover" />
                            <div>
                                <p className="font-semibold">{player.name}</p>
                                <p className="text-sm text-gray-400">{player.teamName}</p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {results.articles.length > 0 && (
                   <div>
                    <h3 className="p-4 text-sm font-bold text-gray-400 border-b border-gray-700">ARTICLES</h3>
                    <ul>
                      {results.articles.map(article => (
                        <li key={`article-${article.id}`}>
                          <Link to={`/news/${article.id}`} onClick={onClose} className="block p-4 hover:bg-black/30">
                            <p className="font-semibold">{article.title}</p>
                             <p className="text-sm text-gray-400">{article.category}</p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="p-10 text-center text-gray-400">
                <p>No results found for "{query}"</p>
              </div>
            )}
          </div>
        )}
        <button onClick={onClose} className="absolute -top-12 right-0 md:-top-20 md:right-0 text-white hover:text-bolavision-gold transition-colors">
            <CloseIcon className="w-10 h-10"/>
            <span className="sr-only">Close search</span>
        </button>
      </div>
    </div>
  );
};

export default Search;