import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { ARTICLES } from '../constants';
import { Article } from '../types';
import { inputClasses, selectClasses } from '../components/ui/formStyles';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { LinkIcon } from '../components/icons/LinkIcon';
import { CloseIcon } from '../components/icons/CloseIcon';

const SubmitArticlePage: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        category: 'Match Reports',
        content: '',
    });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [affiliateLinks, setAffiliateLinks] = useState<{ title: string; url: string; imageUrl: string }[]>([]);
    const [newAffiliateLink, setNewAffiliateLink] = useState({ title: '', url: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const previewUrl = URL.createObjectURL(file);
            if (imagePreview) URL.revokeObjectURL(imagePreview);
            setImagePreview(previewUrl);
        }
    };
    
    useEffect(() => {
        return () => {
            if (imagePreview) URL.revokeObjectURL(imagePreview);
        };
    }, [imagePreview]);

    const handleAddAffiliateLink = () => {
        if (newAffiliateLink.title && newAffiliateLink.url) {
            setAffiliateLinks(prev => [...prev, { ...newAffiliateLink, imageUrl: `https://picsum.photos/seed/${Math.random()}/100` }]);
            setNewAffiliateLink({ title: '', url: '' });
        }
    };

    const handleRemoveAffiliateLink = (indexToRemove: number) => {
        setAffiliateLinks(prev => prev.filter((_, index) => index !== indexToRemove));
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        
        const nextId = ARTICLES.length > 0 ? Math.max(...ARTICLES.map(a => a.id)) + 1 : 1;
        
        const newArticle: Article = {
            id: nextId,
            authorId: 1, // Mock author ID
            title: formData.title,
            category: formData.category,
            content: formData.content,
            excerpt: formData.content.substring(0, 150) + '...',
            imageUrl: imagePreview || `https://picsum.photos/seed/a${nextId}/400/225`,
            affiliateLinks: user?.subscriptionTier === 'pro' ? affiliateLinks : undefined,
            analytics: { views: 0, reads: 0, engagement: 0, viewsByDay: [] },
        };
        
        ARTICLES.unshift(newArticle);
        navigate(`/news/${nextId}`);
    };

    return (
        <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Submit an Article</h1>
            <p className="text-gray-400 mb-8">Share your story with the BolaVision community.</p>

            <form onSubmit={handleSubmit} className="bg-bolavision-grey p-8 rounded-lg shadow-xl space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-1">Article Title</label>
                    <input type="text" name="title" id="title" required value={formData.title} onChange={handleChange} className={inputClasses} />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-1">Category</label>
                        <select name="category" id="category" required value={formData.category} onChange={handleChange} className={selectClasses}>
                            <option>Match Reports</option>
                            <option>Analysis</option>
                            <option>Player Spotlight</option>
                            <option>Opinion</option>
                            <option>League News</option>
                        </select>
                    </div>
                     <div>
                        <label htmlFor="imageFile" className="block text-sm font-medium text-gray-300 mb-1">Main Image</label>
                         <input 
                            type="file" 
                            name="imageFile"
                            id="imageFile"
                            onChange={handleImageChange}
                            accept="image/png, image/jpeg"
                            className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-bolavision-gold file:text-black hover:file:bg-yellow-300 cursor-pointer"
                        />
                    </div>
                </div>

                {imagePreview && (
                    <div>
                        <p className="text-sm font-medium text-gray-300 mb-2">Image Preview:</p>
                        <img src={imagePreview} alt="Article preview" className="max-h-60 rounded-lg" />
                    </div>
                )}
                
                <div>
                    <label htmlFor="content" className="block text-sm font-medium text-gray-300 mb-1">Content</label>
                    <textarea 
                        name="content" 
                        id="content" 
                        rows={12} 
                        required 
                        value={formData.content} 
                        onChange={handleChange} 
                        className={inputClasses} 
                        placeholder="Write your article here... Markdown is supported."
                    ></textarea>
                </div>
                
                {/* Pro Feature: Affiliate Links */}
                {user?.subscriptionTier === 'pro' ? (
                    <div className="border-t border-gray-700 pt-6">
                        <h3 className="text-lg font-bold text-bolavision-gold mb-4 flex items-center gap-2">
                           <LinkIcon className="w-5 h-5"/> Product & Affiliate Links (Pro Feature)
                        </h3>
                         <div className="space-y-2">
                            {affiliateLinks.map((link, index) => (
                                <div key={index} className="flex items-center justify-between bg-black p-2 rounded-md">
                                    <p className="text-sm">{link.title}</p>
                                    <button type="button" onClick={() => handleRemoveAffiliateLink(index)} className="text-red-500 hover:text-red-400"><CloseIcon className="w-4 h-4" /></button>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2 mt-4">
                             <input type="text" value={newAffiliateLink.title} onChange={e => setNewAffiliateLink({...newAffiliateLink, title: e.target.value})} placeholder="Link Title" className={inputClasses} />
                             <input type="url" value={newAffiliateLink.url} onChange={e => setNewAffiliateLink({...newAffiliateLink, url: e.target.value})} placeholder="https://..." className={inputClasses} />
                             <button type="button" onClick={handleAddAffiliateLink} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600">Add</button>
                        </div>
                    </div>
                ) : (
                    <div className="border-t border-gray-700 pt-6 text-center bg-black/50 p-6 rounded-lg">
                        <SparklesIcon className="w-8 h-8 mx-auto text-bolavision-gold" />
                        <h3 className="text-lg font-bold text-white mt-2">Unlock Monetization</h3>
                        <p className="text-sm text-gray-400 mt-1">Upgrade to a Pro account to add affiliate links to your articles.</p>
                         <Link to="/dashboard/subscription" className="mt-4 inline-block bg-bolavision-gold text-black text-sm font-bold py-2 px-4 rounded-full hover:bg-yellow-300">Upgrade Now</Link>
                    </div>
                )}

                <div className="flex items-center space-x-4 pt-4">
                    <button type="submit" className="w-full bg-bolavision-gold text-black font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 text-lg">
                        Submit for Publication
                    </button>
                    <Link to="/dashboard" className="w-full text-center bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors duration-300 text-lg">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
};

export default SubmitArticlePage;