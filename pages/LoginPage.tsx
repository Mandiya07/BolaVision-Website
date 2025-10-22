import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { OfficialBolaVisionLogo } from '../components/icons/OfficialBolaVisionLogo';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const userType: 'club' | 'league' | 'journo' | 'site' = location.state?.userType || 'club';

  const titleMap = {
    club: 'Club Admin Login',
    league: 'League Admin Login',
    journo: 'Photojournalist Login',
    site: 'Site Admin Login',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, userType);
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
            {titleMap[userType]}
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <input type="hidden" name="remember" value="true" />
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={inputClasses}
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password-2" className="sr-only">Password</label>
              <input
                id="password-2"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className={inputClasses}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-bolavision-gold hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bolavision-grey focus:ring-yellow-400"
            >
              Sign in
            </button>
          </div>
        </form>
         <div className="text-sm text-center">
            <Link to="/register" className="font-medium text-bolavision-gold hover:text-yellow-300">
                Register your Organization or as a Journalist
            </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;