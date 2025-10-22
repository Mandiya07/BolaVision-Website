import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { MATCHES, MATCH_PHOTOS } from '../constants';
import { MatchPhoto } from '../types';
import { inputClasses } from '../components/ui/formStyles';
import { CloseIcon } from '../components/icons/CloseIcon';
import { SearchIcon } from '../components/icons/SearchIcon';

interface PhotoPreview {
    file: File;
    previewUrl: string;
    caption: string;
}

const UploadPhotosPage: React.FC = () => {
    const { user } = useAuth();
    const [selectedMatchId, setSelectedMatchId] = useState<string>('');
    const [photoPreviews, setPhotoPreviews] = useState<PhotoPreview[]>([]);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedCount, setSubmittedCount] = useState(0);

    // New state for search functionality
    const [matchSearch, setMatchSearch] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);
    const searchWrapperRef = useRef<HTMLDivElement>(null);


    const availableMatches = useMemo(() => {
        return MATCHES.filter(m => m.status !== 'UPCOMING')
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, []);

    const filteredMatches = useMemo(() => {
        if (!matchSearch) return [];
        const lowerCaseSearch = matchSearch.toLowerCase();
        return availableMatches.filter(match => 
            `${match.homeTeam.name} vs ${match.awayTeam.name}`.toLowerCase().includes(lowerCaseSearch) ||
            match.date.includes(lowerCaseSearch)
        ).slice(0, 5); // Limit suggestions
    }, [matchSearch, availableMatches]);

    const selectedMatch = useMemo(() => {
        if (!selectedMatchId) return null;
        return availableMatches.find(m => m.id.toString() === selectedMatchId);
    }, [selectedMatchId, availableMatches]);


    // Cleanup object URLs on unmount
    useEffect(() => {
        return () => {
            photoPreviews.forEach(p => URL.revokeObjectURL(p.previewUrl));
        };
    }, [photoPreviews]);

     // Click outside to close suggestions
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) {
            return;
        }

        // Fix: Use a for loop to iterate over the FileList. This avoids a type inference issue
        // with Array.from that was causing the file object to be typed as 'unknown'.
        const newPreviews: PhotoPreview[] = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            newPreviews.push({
                file,
                previewUrl: URL.createObjectURL(file),
                caption: '',
            });
        }
        setPhotoPreviews(prev => [...prev, ...newPreviews]);
    };

    const handleCaptionChange = (index: number, caption: string) => {
        setPhotoPreviews(prev => 
            prev.map((p, i) => i === index ? { ...p, caption } : p)
        );
    };

    const handleRemovePhoto = (index: number) => {
        const photoToRemove = photoPreviews[index];
        URL.revokeObjectURL(photoToRemove.previewUrl);
        setPhotoPreviews(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user || !selectedMatchId || photoPreviews.length === 0) return;
        
        let nextId = MATCH_PHOTOS.length > 0 ? Math.max(...MATCH_PHOTOS.map(p => p.id)) + 1 : 1;
        
        const newPhotos: MatchPhoto[] = photoPreviews.map(p => ({
            id: nextId++,
            matchId: Number(selectedMatchId),
            imageUrl: p.previewUrl, // In a real app, this would be the uploaded URL
            caption: p.caption,
            photographerName: user.name || 'Anonymous',
        }));

        MATCH_PHOTOS.push(...newPhotos);
        setSubmittedCount(newPhotos.length);
        setIsSubmitted(true);
    };

    const handleAddMore = () => {
        setIsSubmitted(false);
        setPhotoPreviews([]);
        setSubmittedCount(0);
        setSelectedMatchId('');
    };

    const handleSelectMatch = (matchId: string) => {
        setSelectedMatchId(matchId);
        setMatchSearch('');
        setShowSuggestions(false);
    };

    const handleClearSelection = () => {
        setSelectedMatchId('');
    };
    
    if (isSubmitted) {
         return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="max-w-md mx-auto bg-bolavision-grey p-10 rounded-lg">
                    <h2 className="text-3xl font-bold text-bolavision-gold mb-4">Upload Successful!</h2>
                    <p className="text-gray-300 mb-6">{submittedCount} photos have been added to the match gallery.</p>
                    <div className="flex space-x-4">
                        <button onClick={handleAddMore} className="flex-1 bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
                            Upload More Photos
                        </button>
                        <Link to="/dashboard" className="flex-1 bg-gray-700 text-white font-bold py-2 px-6 rounded-full hover:bg-gray-600 flex items-center justify-center">
                            Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Upload Match Photos</h1>
            <p className="text-gray-400 mb-8">Contribute your photos to the official match gallery.</p>

            <form onSubmit={handleSubmit} className="bg-bolavision-grey p-8 rounded-lg shadow-xl space-y-6">
                 <div>
                    <label htmlFor="match-search" className="block text-sm font-medium text-gray-300 mb-1">1. Select Match</label>
                     {selectedMatch ? (
                        <div className="flex items-center justify-between bg-black p-3 rounded-lg border border-gray-700">
                            <div>
                                <p className="font-bold">{selectedMatch.homeTeam.name} vs {selectedMatch.awayTeam.name}</p>
                                <p className="text-sm text-gray-400">{selectedMatch.date}</p>
                            </div>
                            <button type="button" onClick={handleClearSelection} className="text-gray-400 hover:text-white">
                                <CloseIcon className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <div className="relative" ref={searchWrapperRef}>
                            <div className="relative">
                                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                                <input
                                    id="match-search"
                                    type="text"
                                    value={matchSearch}
                                    onChange={e => setMatchSearch(e.target.value)}
                                    onFocus={() => setShowSuggestions(true)}
                                    placeholder="Search by team name or date..."
                                    className={`${inputClasses} pl-10`}
                                    autoComplete="off"
                                />
                            </div>
                            {showSuggestions && filteredMatches.length > 0 && (
                                <ul className="absolute z-10 w-full bg-black border border-gray-700 rounded-md mt-1 max-h-60 overflow-y-auto shadow-lg">
                                    {filteredMatches.map(match => (
                                        <li
                                            key={match.id}
                                            onClick={() => handleSelectMatch(match.id.toString())}
                                            className="p-3 hover:bg-gray-800 cursor-pointer"
                                        >
                                            <p className="font-semibold">{match.homeTeam.name} vs {match.awayTeam.name}</p>
                                            <p className="text-sm text-gray-400">{match.date}</p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>
                <fieldset disabled={!selectedMatchId}>
                    <div>
                        <label htmlFor="photo-upload" className={`block text-sm font-medium mb-1 ${!selectedMatchId ? 'text-gray-500' : 'text-gray-300'}`}>2. Add Photos</label>
                        <div className={`mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${!selectedMatchId ? 'border-gray-800 bg-black/20' : 'border-gray-600'}`}>
                            <div className="space-y-1 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                <div className="flex text-sm text-gray-400">
                                    <label htmlFor="photo-upload" className={`relative cursor-pointer bg-bolavision-grey rounded-md font-medium text-bolavision-gold hover:text-yellow-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-bolavision-grey focus-within:ring-bolavision-gold ${!selectedMatchId ? 'pointer-events-none' : ''}`}>
                                        <span>Upload files</span>
                                        <input id="photo-upload" name="photo-upload" type="file" className="sr-only" multiple accept="image/png, image/jpeg" onChange={handleFileChange} disabled={!selectedMatchId} />
                                    </label>
                                    <p className="pl-1">or drag and drop</p>
                                </div>
                                <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                            </div>
                        </div>
                        {!selectedMatchId && <p className="text-xs text-gray-500 mt-1">Please select a match to enable photo uploads.</p>}
                    </div>

                    {photoPreviews.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-bold text-gray-300">3. Add Captions</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {photoPreviews.map((photo, index) => (
                                    <div key={index} className="bg-black p-2 rounded-lg relative">
                                        <img src={photo.previewUrl} alt={`Preview ${index}`} className="w-full h-32 object-cover rounded-md mb-2" />
                                        <input 
                                            type="text"
                                            value={photo.caption}
                                            onChange={e => handleCaptionChange(index, e.target.value)}
                                            className={`${inputClasses} text-sm`}
                                            placeholder="Add a caption..."
                                        />
                                        <button type="button" onClick={() => handleRemovePhoto(index)} className="absolute top-1 right-1 bg-black/70 rounded-full p-1 text-white hover:bg-red-600">
                                            <CloseIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </fieldset>
                 
                <div className="flex items-center space-x-4 pt-4">
                    <button type="submit" disabled={!selectedMatchId || photoPreviews.length === 0} className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg disabled:bg-gray-600 disabled:cursor-not-allowed">
                        Upload {photoPreviews.length > 0 ? `${photoPreviews.length} ` : ''}Photos
                    </button>
                    <Link to="/dashboard" className="w-full text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 text-lg">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
};
export default UploadPhotosPage;