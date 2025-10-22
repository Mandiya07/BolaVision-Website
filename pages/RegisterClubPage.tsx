import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { OfficialBolaVisionLogo } from '../components/icons/OfficialBolaVisionLogo';
import { useAuth } from '../contexts/AuthContext';
import { LEAGUES, REGIONS } from '../constants';
import { Region, Sponsor } from '../types';

const RegisterPage: React.FC = () => {
  const location = useLocation();
  const isCreateLeagueRoute = location.pathname.startsWith('/dashboard/create-league');

  const initialFormType = isCreateLeagueRoute ? 'league' : 'club';
  const [formType, setFormType] = useState<'club' | 'league'>(initialFormType);

  const [formData, setFormData] = useState({
    clubName: '',
    email: '',
    password: '',
    leagueName: '',
    country: '',
    regionId: 'ALL'
  });
  const [newRegionName, setNewRegionName] = useState('');
  const { registerLeague } = useAuth();
  
  const countries = useMemo(() => [...new Set(LEAGUES.map(l => l.country).filter(c => c !== 'Africa'))], []);
  const [availableRegions, setAvailableRegions] = useState<Region[]>([]);

  // Sponsor state
  const [sponsors, setSponsors] = useState<{ name: string; logoUrl: string }[]>([]);
  const [currentSponsorName, setCurrentSponsorName] = useState('');
  const sponsorLogoInputRef = useRef<HTMLInputElement>(null);


  useEffect(() => {
    if (formData.country) {
        setAvailableRegions(REGIONS.filter(r => r.country === formData.country));
    } else {
        setAvailableRegions([]);
    }
    setFormData(f => ({ ...f, regionId: 'ALL'}));
  }, [formData.country]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setFormData(prev => ({...prev, regionId: value}));
    if (value !== 'NEW') {
        setNewRegionName('');
    }
  };

  const handleAddSponsor = () => {
    const file = sponsorLogoInputRef.current?.files?.[0];
    if (currentSponsorName && file) {
        const logoUrl = URL.createObjectURL(file);
        setSponsors(prev => [...prev, { name: currentSponsorName, logoUrl }]);
        setCurrentSponsorName('');
        // Fix: Corrected typo `sponsorLogoInput-ref` to `sponsorLogoInputRef`
        if(sponsorLogoInputRef.current) sponsorLogoInputRef.current.value = '';
    } else {
        alert('Please provide a sponsor name and select a logo file.');
    }
  };

  const handleRemoveSponsor = (index: number) => {
    // Revoke object URL to prevent memory leaks
    URL.revokeObjectURL(sponsors[index].logoUrl);
    setSponsors(prev => prev.filter((_, i) => i !== index));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formType === 'club') {
      alert("Thank you for your interest! Club registration is currently invite-only. Please contact us for more information.");
    } else {
        const regionId = formData.regionId !== 'ALL' && formData.regionId !== 'NEW' ? parseInt(formData.regionId) : undefined;
        registerLeague({
            name: formData.leagueName,
            country: formData.country,
            regionId: regionId
        }, formData.email, sponsors, formData.regionId === 'NEW' ? newRegionName : undefined);
    }
  };

  const inputClasses = "appearance-none rounded-md relative block w-full px-3 py-3 border border-gray-700 bg-black placeholder-gray-500 text-white focus:outline-none focus:ring-bolavision-gold focus:border-bolavision-gold sm:text-sm";

  return (
    <div className="flex items-center justify-center min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-bolavision-grey p-10 rounded-xl shadow-lg">
        <div className="space-y-4">
          <div className="flex flex-col items-center">
              <Link to="/">
                  <OfficialBolaVisionLogo className="text-6xl" />
              </Link>
              <p className="mt-2 text-gray-400 text-sm">“Your Game. Our Vision.”</p>
          </div>
          <h2 className="text-center text-3xl font-extrabold text-white">
            {isCreateLeagueRoute ? 'Create New League' : 'Create an Account'}
          </h2>
        </div>

        {!isCreateLeagueRoute && (
            <div className="flex border-b border-gray-700">
                <button onClick={() => setFormType('club')} className={`flex-1 py-2 text-sm font-medium ${formType === 'club' ? 'border-b-2 border-bolavision-gold text-bolavision-gold' : 'text-gray-400'}`}>
                    Register a Club
                </button>
                <button onClick={() => setFormType('league')} className={`flex-1 py-2 text-sm font-medium ${formType === 'league' ? 'border-b-2 border-bolavision-gold text-bolavision-gold' : 'text-gray-400'}`}>
                    Register a League
                </button>
            </div>
        )}


        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {formType === 'club' ? (
            <div className="rounded-md shadow-sm space-y-4">
              <input name="clubName" type="text" required className={inputClasses} placeholder="Club Name" />
              <input name="email" type="email" required className={inputClasses} placeholder="Contact Email Address" />
              <input name="password" type="password" required className={inputClasses} placeholder="Password" />
            </div>
          ) : (
            <div className="rounded-md shadow-sm space-y-4">
              <input name="leagueName" type="text" required className={inputClasses} placeholder="League Name" value={formData.leagueName} onChange={handleChange} />
               <select name="country" required className={inputClasses} value={formData.country} onChange={handleChange}>
                  <option value="">Select Country</option>
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
               <select name="regionId" className={inputClasses} value={formData.regionId} onChange={handleRegionChange} disabled={!formData.country}>
                  <option value="ALL">Nationwide League</option>
                  {availableRegions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                  <option value="NEW">-- Create a new region --</option>
              </select>
               {formData.regionId === 'NEW' && (
                    <div className="pt-2">
                        <label htmlFor="newRegionName" className="block text-sm font-medium text-gray-400 mb-1">New Region Name</label>
                        <input 
                            name="newRegionName" 
                            type="text" 
                            required 
                            className={inputClasses} 
                            placeholder="e.g., Gauteng" 
                            value={newRegionName}
                            onChange={(e) => setNewRegionName(e.target.value)}
                        />
                    </div>
                )}
              <input name="email" type="email" required className={inputClasses} placeholder="Contact Email Address" value={formData.email} onChange={handleChange} />
              <input name="password" type="password" required className={inputClasses} placeholder="Password" value={formData.password} onChange={handleChange}/>
              
              <div className="border-t border-gray-700 pt-4">
                  <h3 className="text-lg font-semibold text-gray-300 mb-2">League Sponsors (Optional)</h3>
                  <div className="space-y-2">
                    <input type="text" value={currentSponsorName} onChange={e => setCurrentSponsorName(e.target.value)} className={inputClasses} placeholder="Sponsor Name" />
                    <input type="file" ref={sponsorLogoInputRef} accept="image/*" className={`${inputClasses} file:text-sm file:font-semibold file:bg-bolavision-gold file:text-black hover:file:bg-yellow-300 file:border-0 file:rounded-full file:px-4 file:py-2 file:mr-4`} />
                    <button type="button" onClick={handleAddSponsor} className="w-full text-sm font-medium rounded-md text-bolavision-gold border border-bolavision-gold py-2 hover:bg-bolavision-gold hover:text-black">Add Sponsor</button>
                  </div>
                  <div className="mt-4 space-y-2">
                    {sponsors.map((sponsor, index) => (
                        <div key={index} className="flex items-center justify-between bg-black p-2 rounded-md">
                           <div className="flex items-center gap-2">
                             <img src={sponsor.logoUrl} alt={sponsor.name} className="w-16 h-8 object-contain bg-white rounded-sm" />
                             <span className="text-sm">{sponsor.name}</span>
                           </div>
                           <button type="button" onClick={() => handleRemoveSponsor(index)} className="text-red-500 hover:text-red-400 text-sm">Remove</button>
                        </div>
                    ))}
                  </div>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-bolavision-gold hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bolavision-grey focus:ring-yellow-400"
            >
              {isCreateLeagueRoute ? 'Create League' : 'Register'}
            </button>
          </div>
        </form>
         {!isCreateLeagueRoute && (
            <div className="text-sm text-center">
                <Link to="/login" className="font-medium text-bolavision-gold hover:text-yellow-300">
                    Already have an account? Sign in
                </Link>
            </div>
         )}
      </div>
    </div>
  );
};

export default RegisterPage;