import React from 'react';
import { Link } from 'react-router-dom';
import { OfficialBolaVisionLogo } from './icons/OfficialBolaVisionLogo';
import NewsletterSignup from './NewsletterSignup';

const Footer: React.FC = () => {
  return (
    <footer className="bg-bolavision-grey border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center mb-4">
              <OfficialBolaVisionLogo className="text-5xl" />
            </Link>
            <p className="text-gray-400 text-sm">“Your Game. Our Vision.”</p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Navigation</h3>
              <ul className="mt-4 space-y-4">
                <li><Link to="/fixtures" className="text-base text-gray-300 hover:text-bolavision-gold">Fixtures</Link></li>
                <li><Link to="/live" className="text-base text-gray-300 hover:text-bolavision-gold">Live</Link></li>
                <li><Link to="/teams" className="text-base text-gray-300 hover:text-bolavision-gold">Teams</Link></li>
                <li><Link to="/standings" className="text-base text-gray-300 hover:text-bolavision-gold">Standings</Link></li>
                <li><Link to="/broadcast" className="text-base text-gray-300 hover:text-bolavision-gold">Broadcast</Link></li>
                <li><Link to="/highlights" className="text-base text-gray-300 hover:text-bolavision-gold">Highlights</Link></li>
                <li><Link to="/news" className="text-base text-gray-300 hover:text-bolavision-gold">News</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Support</h3>
              <ul className="mt-4 space-y-4">
                <li><Link to="/about" className="text-base text-gray-300 hover:text-bolavision-gold">About Us</Link></li>
                <li><Link to="/contact" className="text-base text-gray-300 hover:text-bolavision-gold">Contact</Link></li>
                <li><Link to="/faq" className="text-base text-gray-300 hover:text-bolavision-gold">FAQ</Link></li>
                <li><Link to="/terms" className="text-base text-gray-300 hover:text-bolavision-gold">Terms of Service</Link></li>
                <li><Link to="/write-for-us" className="text-base text-gray-300 hover:text-bolavision-gold">Write for Us</Link></li>
                <li><Link to="/register" className="text-base text-gray-300 hover:text-bolavision-gold">Professional Registration</Link></li>
              </ul>
            </div>
          </div>
          
          <div>
             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Stay Connected</h3>
             <p className="mt-4 text-base text-gray-300">Get the latest news, fixtures, and highlights delivered to your inbox.</p>
             <NewsletterSignup />
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8">
          <p className="text-base text-gray-400 text-center">&copy; {new Date().getFullYear()} BolaVision. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;