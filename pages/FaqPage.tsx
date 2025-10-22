import React from 'react';

const FaqPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto bg-bolavision-grey p-8 rounded-lg">
        <h1 className="text-4xl font-black tracking-tight mb-8">Frequently Asked Questions</h1>
        <div className="space-y-8 text-gray-300">
            <div>
                <h2 className="text-2xl font-bold text-bolavision-gold mb-2">How can I watch live matches?</h2>
                <p>Live matches are available directly on our platform. Look for matches marked with a "LIVE" or "Watch Now" button on the homepage and fixtures page. A Club Pass may be required for certain streams.</p>
            </div>
            <div>
                <h2 className="text-2xl font-bold text-bolavision-gold mb-2">How do I submit my team's match?</h2>
                <p>You can submit a match for streaming or inclusion in our results by navigating to the "Submit Match" page. You'll need to provide details such as the match link, teams involved, and date/time. Submissions are reviewed by our team before going live.</p>
            </div>
            <div>
                <h2 className="text-2xl font-bold text-bolavision-gold mb-2">Is BolaVision free to use?</h2>
                <p>Viewing scores, standings, and news is completely free. Some live streams and premium content may require a subscription or a one-time pass to access.</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FaqPage;