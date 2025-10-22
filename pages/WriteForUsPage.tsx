import React from 'react';
import { Link } from 'react-router-dom';
import { PencilSquareIcon } from '../components/icons/PencilSquareIcon';
import { UsersIcon } from '../components/icons/UsersIcon';
import { DollarSignIcon } from '../components/icons/DollarSignIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';

const WriteForUsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
            <PencilSquareIcon className="mx-auto h-16 w-16 text-bolavision-gold" />
            <h1 className="text-5xl font-black tracking-tight mt-4">Share Your Passion. Grow Your Audience.</h1>
            <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                Are you a football journalist, influencer, or passionate storyteller? Join BolaVision's contributor network and share your insights with thousands of dedicated African football fans.
            </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="bg-bolavision-grey p-8 rounded-lg">
                <UsersIcon className="h-12 w-12 mx-auto text-bolavision-gold mb-4" />
                <h2 className="text-2xl font-bold">Reach a Dedicated Audience</h2>
                <p className="mt-2 text-gray-400">
                    Connect with a highly engaged community of football lovers who are passionate about the local game.
                </p>
            </div>
             <div className="bg-bolavision-grey p-8 rounded-lg">
                <DollarSignIcon className="h-12 w-12 mx-auto text-bolavision-gold mb-4" />
                <h2 className="text-2xl font-bold">Monetize Your Content</h2>
                <p className="mt-2 text-gray-400">
                    Partner with leading brands to create authentic sponsored content and earn revenue from your expertise.
                </p>
            </div>
             <div className="bg-bolavision-grey p-8 rounded-lg">
                <PencilSquareIcon className="h-12 w-12 mx-auto text-bolavision-gold mb-4" />
                <h2 className="text-2xl font-bold">Build Your Brand</h2>
                <p className="mt-2 text-gray-400">
                    Establish yourself as a leading voice in African football with a dedicated author profile on a trusted platform.
                </p>
            </div>
        </div>

        <div className="mt-16 bg-bolavision-grey border-2 border-bolavision-gold/30 rounded-lg p-10 text-center">
            <SparklesIcon className="w-12 h-12 text-bolavision-gold mx-auto mb-4" />
            <h2 className="text-3xl font-bold">Become a Pro Contributor</h2>
            <p className="mt-2 text-gray-400 max-w-2xl mx-auto">
                Take your influence to the next level. Our Pro tier gives you the tools to understand your audience, monetize your work, and enhance your professional profile.
            </p>
            <div className="mt-6">
                <Link
                    to="/journalist-pro"
                    className="inline-block bg-bolavision-gold text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-300 transition-colors"
                >
                    Explore Pro Benefits
                </Link>
            </div>
        </div>
        
        <div className="text-center mt-16 bg-bolavision-grey p-10 rounded-lg">
            <h2 className="text-3xl font-bold">Ready to Join Us?</h2>
            <p className="mt-2 text-gray-400">
                Register as a journalist to get started. Our team will review your profile and get in touch about contribution and partnership opportunities.
            </p>
            <div className="mt-6">
                <Link
                    to="/register"
                    state={{ formType: 'journo' }}
                    className="inline-block bg-white text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-colors"
                >
                    Register as a Journalist
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WriteForUsPage;