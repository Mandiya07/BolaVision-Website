import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ChartBarIcon } from '../components/icons/ChartBarIcon';
import { DollarSignIcon } from '../components/icons/DollarSignIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { LinkIcon } from '../components/icons/LinkIcon';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-bolavision-grey p-8 rounded-lg">
        <div className="flex-shrink-0 mb-4">{icon}</div>
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="mt-2 text-gray-400">{description}</p>
    </div>
);


const JournalistProPage: React.FC = () => {
    const { user } = useAuth();
  
    return (
        <div className="bg-black">
            {/* Hero Section */}
            <div className="relative text-center py-20 md:py-32 overflow-hidden bg-bolavision-grey">
                <div className="absolute inset-0 bg-gradient-to-t from-bolavision-black via-transparent to-bolavision-black opacity-50 z-10"></div>
                <div className="relative z-20 container mx-auto px-4">
                    <SparklesIcon className="w-16 h-16 mx-auto text-bolavision-gold mb-4" />
                    <h1 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter">Become a Pro Contributor</h1>
                    <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                        Elevate your influence. Unlock powerful tools designed to help you grow your audience, build your brand, and monetize your passion for African football.
                    </p>
                    <div className="mt-8">
                         <Link 
                            to={user ? "/dashboard/subscription" : "/register"}
                            state={!user ? { formType: 'journo' } : {}}
                            className="bg-bolavision-gold text-black font-bold py-4 px-10 rounded-full text-xl hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                        >
                            {user ? 'Upgrade Now' : 'Get Started'}
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    <FeatureCard 
                        icon={<ChartBarIcon className="w-12 h-12 text-bolavision-gold" />}
                        title="Detailed Article Analytics"
                        description="Go beyond simple view counts. Understand who your readers are, how engaged they are, and what content resonates most with detailed, easy-to-understand dashboards."
                    />
                    <FeatureCard 
                        icon={<DollarSignIcon className="w-12 h-12 text-bolavision-gold" />}
                        title="Priority Brand Partnerships"
                        description="Get first access to paid partnership opportunities with leading brands. Monetize your influence by creating authentic sponsored content for our engaged audience."
                    />
                    <FeatureCard 
                        icon={<SparklesIcon className="w-12 h-12 text-bolavision-gold" />}
                        title="Enhanced Author Profile"
                        description="Make your profile stand out. Pro contributors get a customizable banner image and a verification badge to build credibility and attract more followers."
                    />
                     <FeatureCard 
                        icon={<LinkIcon className="w-12 h-12 text-bolavision-gold" />}
                        title="Affiliate Link Tools"
                        description="Earn revenue directly from your articles. Easily embed affiliate links for products, merchandise, or tickets, and earn a commission on sales you drive."
                    />
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-bolavision-grey">
                 <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <h2 className="text-4xl font-black text-white">Ready to Take the Next Step?</h2>
                    <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                       Join the premier network of African football storytellers.
                    </p>
                     <div className="mt-8">
                         <Link 
                           to={user ? "/dashboard/subscription" : "/register"}
                           state={!user ? { formType: 'journo' } : {}}
                           className="bg-bolavision-gold text-black font-bold py-4 px-10 rounded-full text-xl hover:bg-yellow-300 transition-colors duration-300 transform hover:scale-105 inline-block"
                        >
                            {user ? 'Upgrade to Pro' : 'Sign Up as a Journalist'}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JournalistProPage;
