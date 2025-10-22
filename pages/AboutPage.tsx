import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto bg-bolavision-grey p-8 rounded-lg">
        <h1 className="text-4xl font-black tracking-tight mb-8">About BolaVision</h1>
        <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed space-y-6">
          <p>BolaVision is a premier sports media and analytics platform dedicated to covering and streaming amateur and semi-professional football matches across Africa.</p>
          <p>Our mission is to shine a spotlight on the incredible talent and passionate communities that form the backbone of African football. We provide high-quality live streams, in-depth match analysis, and a central hub for fans, clubs, and leagues to connect and grow.</p>
          <p>From the grassroots to the main stage, BolaVision is where African football comes to life.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;