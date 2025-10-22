import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mx-auto bg-bolavision-grey p-8 rounded-lg">
        <h1 className="text-4xl font-black tracking-tight mb-8">Terms of Service</h1>
        <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed space-y-6">
            <p>Welcome to BolaVision. By accessing or using our website and services, you agree to be bound by these Terms of Service and our Privacy Policy.</p>
            <h2 className="text-2xl font-bold text-bolavision-gold">1. Use of Service</h2>
            <p>BolaVision provides a platform for streaming and viewing football matches, and related content. You agree to use the service for personal, non-commercial use only and in compliance with all applicable laws.</p>
            <h2 className="text-2xl font-bold text-bolavision-gold">2. User Content</h2>
            <p>If you submit match links or other content, you grant BolaVision a worldwide, non-exclusive, royalty-free license to use, distribute, and display that content in connection with the service.</p>
            <h2 className="text-2xl font-bold text-bolavision-gold">3. Disclaimers</h2>
            <p>The service is provided "as is" without any warranties. BolaVision does not guarantee the availability, accuracy, or quality of any content or stream.</p>
            <p>These terms are subject to change. Continued use of the service constitutes acceptance of the new terms.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;