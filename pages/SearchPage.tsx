

import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { TEAMS, ARTICLES } from '../constants';
import { Team, Player, Article } from '../types';
import ArticleCard from '../components/ArticleCard';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '../components/ui/Tabs';


type AugmentedPlayer = Player & { teamId: number; teamName: string; teamLogoUrl: string };

interface SearchResults {
  teams: Team[];
  players: AugmentedPlayer[];
  articles: Article[];
}

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const results: SearchResults = useMemo(() => {
    if (query.trim().length < 2) {
      return { teams: [], players: [], articles: [] };
    }

    const lowerCaseQuery = query.toLowerCase();

    // Search Teams
    const foundTeams = TEAMS.filter(team =>
      team.name.toLowerCase().includes(lowerCaseQuery)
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

    // Search Articles
    const foundArticles = ARTICLES.filter(article =>
      article.title.toLowerCase().includes(lowerCaseQuery) ||
      article.content.toLowerCase().includes(lowerCaseQuery)
    );

    return {
      teams: foundTeams,
      players: foundPlayers,
      articles: foundArticles,
    };
  }, [query]);

  const hasResults = results.teams.length > 0 || results.players.length > 0 || results.articles.length > 0;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black tracking-tight mb-8">
        Search Results for <span className="text-bolavision-gold">"{query}"</span>
      </h1>

      {query.trim().length < 2 ? (
        <div className="text-center py-16 bg-bolavision-grey rounded-lg">
            <p className="text-gray-400">Please enter at least 2 characters to search.</p>
        </div>
      ) : hasResults ? (
        <Tabs>
          <TabList>
            {results.teams.length > 0 && <Tab index={0}>Teams ({results.teams.length})</Tab>}
            {results.players.length > 0 && <Tab index={1}>Players ({results.players.length})</Tab>}
            {results.articles.length > 0 && <Tab index={2}>Articles ({results.articles.length})</Tab>}
          </TabList>
          <TabPanels>
            <TabPanel>
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                 {results.teams.map(team => (
                    <Link
                        key={team.id}
                        to={`/teams/${team.id}`}
                        className="group bg-bolavision-grey rounded-lg p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-bolavision-gold hover:text-black shadow-lg"
                    >
                        <img
                            src={team.logoUrl}
                            alt={`${team.name} logo`}
                            className="h-20 w-20 mb-4 transition-transform duration-300 group-hover:scale-110"
                            onError={(e) => (e.currentTarget.src = 'https://picsum.photos/seed/teamlogo-lg/80')}
                        />
                        <h2 className="text-lg font-bold">{team.name}</h2>
                    </Link>
                ))}
              </div>
            </TabPanel>
             <TabPanel>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.players.map(player => (
                  <Link to={`/players/${player.id}`} key={player.id} className="bg-bolavision-grey rounded-lg p-4 flex items-center space-x-4 hover:bg-gray-800 transition-colors">
                    <img src={player.imageUrl} alt={player.name} className="h-16 w-16 rounded-full object-cover" />
                    <div>
                      <p className="font-bold text-lg">{player.name}</p>
                      <p className="text-gray-400">{player.teamName}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </TabPanel>
            <TabPanel>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {results.articles.map(article => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
            </TabPanel>
          </TabPanels>
        </Tabs>
      ) : (
        <div className="text-center py-16 bg-bolavision-grey rounded-lg">
            <p className="text-gray-400">No results found for your query.</p>
        </div>
      )}
    </div>
  );
};

export default SearchPage;