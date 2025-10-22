import React, { useState, useMemo } from 'react';
// Fix: Corrected import path for constants.
import { HIGHLIGHTS } from '../constants';
import VideoPlayer from '../components/VideoPlayer';
import { inputClasses } from '../components/ui/formStyles';
import { SearchIcon } from '../components/icons/SearchIcon';

const HighlightsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHighlights = useMemo(() => {
    if (!searchQuery.trim()) {
      return HIGHLIGHTS;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return HIGHLIGHTS.filter(h => 
      h.title.toLowerCase().includes(lowercasedQuery)
    );
  }, [searchQuery]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black tracking-tight mb-8">Highlights & Top Plays</h1>
      
      <div className="mb-8 max-w-lg">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search highlights by title..."
            className={`${inputClasses} pl-10`}
          />
        </div>
      </div>

      {filteredHighlights.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredHighlights.map(highlight => (
            <div key={highlight.id}>
              <VideoPlayer videoUrl={highlight.videoUrl} thumbnailUrl={highlight.thumbnailUrl} />
              <h2 className="text-xl font-bold mt-4">{highlight.title}</h2>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-bolavision-grey rounded-lg">
          <p className="text-gray-400">No highlights found for "{searchQuery}".</p>
        </div>
      )}
    </div>
  );
};

export default HighlightsPage;