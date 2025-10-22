import React, { useState } from 'react';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';

const NewsletterSignup: React.FC = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically integrate with a newsletter service API
        console.log('Newsletter signup for:', email);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="mt-4 bg-bolavision-green/20 text-bolavision-green font-semibold text-center p-3 rounded-lg border border-bolavision-green/50">
                Thanks for subscribing!
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="mt-4">
            <div className="flex items-center gap-2">
                <input
                    type="email"
                    name="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-md border-0 bg-white/5 py-2 px-3 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-bolavision-gold sm:text-sm sm:leading-6"
                    placeholder="Enter your email"
                    required
                />
                <button
                    type="submit"
                    className="bg-bolavision-gold p-2.5 rounded-md text-black hover:bg-yellow-300 transition-colors"
                    aria-label="Subscribe to newsletter"
                >
                    <PaperAirplaneIcon className="h-5 w-5" />
                </button>
            </div>
        </form>
    );
};

export default NewsletterSignup;
