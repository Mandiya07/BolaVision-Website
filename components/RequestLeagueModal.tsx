import React, { useState, useMemo, useEffect } from 'react';
import { REGIONS, LEAGUES } from '../constants';
import { CloseIcon } from './icons/CloseIcon';
import { Region } from '../types';
import { inputClasses, selectClasses } from './ui/formStyles';

interface RequestLeagueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const RequestLeagueModal: React.FC<RequestLeagueModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    leagueName: '',
    country: '',
    regionId: 'ALL'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const countries = useMemo(() => [...new Set(LEAGUES.map(l => l.country).filter(c => c !== 'Africa'))], []);
  const [availableRegions, setAvailableRegions] = useState<Region[]>([]);

  useEffect(() => {
    if (formData.country) {
      setAvailableRegions(REGIONS.filter(r => r.country === formData.country));
    } else {
      setAvailableRegions([]);
    }
    setFormData(f => ({ ...f, regionId: 'ALL' }));
  }, [formData.country]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("League Request Submitted:", formData); // Simulate API call
    setIsSubmitted(true);
  };
  
  const handleClose = () => {
    if (isSubmitted) {
        onSuccess();
    }
    // Reset state for next time
    setFormData({ leagueName: '', country: '', regionId: 'ALL' });
    setIsSubmitted(false);
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4" onClick={handleClose}>
      <div className="relative w-full max-w-lg bg-bolavision-grey rounded-lg shadow-xl p-8" onClick={e => e.stopPropagation()}>
        <button onClick={handleClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
          <CloseIcon className="w-6 h-6" />
        </button>

        {isSubmitted ? (
          <div className="text-center">
            <h2 className="text-3xl font-bold text-bolavision-gold mb-4">Request Submitted!</h2>
            <p className="text-gray-300 mb-6">
              Thank you for your request to add "{formData.leagueName}". Our team will review it, and you will be notified once it has been approved and added to the platform.
            </p>
            <button onClick={handleClose} className="bg-bolavision-gold text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-300">
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-white mb-2">Request a New League</h2>
            <p className="text-gray-400 mb-6">If a league is missing, please provide the details below. We'll review and add it to our system.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="leagueName" className="block text-sm font-medium text-gray-300 mb-1">League Name</label>
                <input type="text" name="leagueName" id="leagueName" required value={formData.leagueName} onChange={handleChange} className={inputClasses} />
              </div>
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-300 mb-1">Country</label>
                <select name="country" id="country" required value={formData.country} onChange={handleChange} className={selectClasses}>
                  <option value="">Select Country</option>
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="regionId" className="block text-sm font-medium text-gray-300 mb-1">Region (if applicable)</label>
                <select name="regionId" id="regionId" value={formData.regionId} onChange={handleChange} className={selectClasses} disabled={availableRegions.length === 0}>
                  <option value="ALL">Nationwide League</option>
                  {availableRegions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div className="pt-2">
                <button type="submit" className="w-full bg-bolavision-gold text-black font-bold py-3 rounded-lg hover:bg-yellow-300">
                  Submit Request
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default RequestLeagueModal;