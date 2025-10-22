import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { OfficialBolaVisionLogo } from './icons/OfficialBolaVisionLogo';
import { useAuth } from '../contexts/AuthContext';
import { SearchIcon } from './icons/SearchIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import Search from './Search';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginMenuOpen, setIsLoginMenuOpen] = useState(false);
  const [isSignupMenuOpen, setIsSignupMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, logout } = useAuth();
  const loginMenuRef = useRef<HTMLDivElement>(null);
  const signupMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const navLinkClasses = "text-white hover:text-bolavision-gold transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium";
  const activeNavLinkClasses = "text-bolavision-gold bg-bolavision-grey";

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => 
    isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses;
  
  const getMobileNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    const mobileBase = "block px-3 py-2 rounded-md text-base font-medium";
    return isActive ? `${mobileBase} ${activeNavLinkClasses}` : `${mobileBase} text-white hover:bg-gray-700`;
  }
  
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (loginMenuRef.current && !loginMenuRef.current.contains(event.target as Node)) {
        setIsLoginMenuOpen(false);
      }
      if (signupMenuRef.current && !signupMenuRef.current.contains(event.target as Node)) {
        setIsSignupMenuOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [loginMenuRef, signupMenuRef, moreMenuRef]);
  
  const isMoreMenuActive = [
    '/teams',
    '/international-fixtures',
    '/tournaments',
    '/broadcast',
    '/player-of-the-week',
    '/standings',
    '/news',
    '/live',
  ].some(path => location.pathname.startsWith(path));

  const moreButtonClasses = isMoreMenuActive 
    ? `${navLinkClasses} ${activeNavLinkClasses}` 
    : navLinkClasses;

  return (
    <>
      <header className="bg-bolavision-black/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <OfficialBolaVisionLogo className="text-3xl" />
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink to="/" className={getNavLinkClass} end>Home</NavLink>
                <NavLink to="/fixtures" className={getNavLinkClass}>Fixtures & Results</NavLink>

                {/* More Dropdown */}
                <div className="relative" ref={moreMenuRef}>
                  <button
                    onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                    className={`${moreButtonClasses} flex items-center gap-1`}
                  >
                    <span>More</span>
                    <ChevronDownIcon className={`w-4 h-4 transition-transform ${isMoreMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isMoreMenuOpen && (
                    <div className="absolute left-0 mt-2 w-56 bg-bolavision-grey rounded-md shadow-lg py-1 z-50 border border-black">
                      <NavLink
                        to="/standings"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        Standings
                      </NavLink>
                       <NavLink
                        to="/news"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        News & Blog
                      </NavLink>
                       <NavLink
                        to="/teams"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        Teams
                      </NavLink>
                      <NavLink
                        to="/international-fixtures"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        International
                      </NavLink>
                      <NavLink
                        to="/tournaments"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        Tournaments
                      </NavLink>
                      <NavLink
                        to="/live"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        Live Matches
                      </NavLink>
                      <NavLink
                        to="/broadcast"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        Broadcast
                      </NavLink>
                      <NavLink
                        to="/player-of-the-week"
                        onClick={() => setIsMoreMenuOpen(false)}
                        className={({ isActive }) => `block px-4 py-2 text-sm text-white hover:bg-black/50 ${isActive ? 'bg-black/50' : ''}`}
                      >
                        Player of the Week
                      </NavLink>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
                <button
                    onClick={() => setIsSearchOpen(true)}
                    className="relative bg-bolavision-grey border border-gray-700 rounded-full py-2 pl-10 pr-4 text-sm text-left text-gray-400 w-40 hover:w-56 transition-all duration-300 ease-in-out"
                >
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                    Search...
                </button>
               {user ? (
                <div className="flex items-center space-x-4">
                  {user.subscriptionTier !== 'pro' && (user.role === 'fan' || user.role === 'photo_journo') && (
                     <Link 
                        to={user.role === 'photo_journo' ? '/journalist-pro' : '/subscribe'}
                        className="bg-bolavision-gold text-bolavision-black font-bold py-2 px-4 rounded-full hover:bg-yellow-300 transition-colors duration-300 text-sm"
                     >
                        Go Pro
                    </Link>
                  )}
                  <NavLink to="/dashboard" className="bg-bolavision-grey text-white font-bold py-2 px-4 rounded-full hover:bg-gray-700 transition-colors duration-300 text-sm">
                    Dashboard
                  </NavLink>
                  <button onClick={logout} className="bg-red-600 text-white font-bold py-2 px-4 rounded-full hover:bg-red-500 transition-colors duration-300 text-sm">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                    {/* Sign Up Dropdown */}
                    <div className="relative" ref={signupMenuRef}>
                      <button
                        onClick={() => setIsSignupMenuOpen(!isSignupMenuOpen)}
                        className="bg-bolavision-gold text-bolavision-black font-bold py-2 px-4 rounded-full hover:bg-yellow-300 transition-colors duration-300 text-sm whitespace-nowrap flex items-center space-x-2"
                      >
                        <span>Sign Up</span>
                        <ChevronDownIcon className={`w-4 h-4 transition-transform ${isSignupMenuOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isSignupMenuOpen && (
                        <div className="absolute right-0 mt-2 w-56 bg-bolavision-grey rounded-md shadow-lg py-1 z-50 border border-black">
                          <Link to="/signup" onClick={() => setIsSignupMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Sign Up as a Fan
                          </Link>
                           <div className="border-t border-gray-700 my-1"></div>
                          <Link to="/register" state={{ formType: 'club' }} onClick={() => setIsSignupMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Register a Club
                          </Link>
                          <Link to="/register" state={{ formType: 'league' }} onClick={() => setIsSignupMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Register a League
                          </Link>
                          <Link to="/register" state={{ formType: 'journo' }} onClick={() => setIsSignupMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Register as Journalist
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Login Dropdown */}
                    <div className="relative" ref={loginMenuRef}>
                      <button
                        onClick={() => setIsLoginMenuOpen(!isLoginMenuOpen)}
                        className="bg-bolavision-grey text-white font-bold py-2 px-4 rounded-full hover:bg-gray-700 transition-colors duration-300 text-sm whitespace-nowrap flex items-center space-x-2"
                      >
                        <span>Login</span>
                        <ChevronDownIcon className={`w-4 h-4 transition-transform ${isLoginMenuOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isLoginMenuOpen && (
                        <div className="absolute right-0 mt-2 w-56 bg-bolavision-grey rounded-md shadow-lg py-1 z-50 border border-black">
                          <Link to="/login" state={{ userType: 'fan' }} onClick={() => setIsLoginMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Fan Login
                          </Link>
                           <div className="border-t border-gray-700 my-1"></div>
                          <Link to="/login" state={{ userType: 'club' }} onClick={() => setIsLoginMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Club Admin Login
                          </Link>
                          <Link to="/login" state={{ userType: 'league' }} onClick={() => setIsLoginMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            League Admin Login
                          </Link>
                          <Link to="/login" state={{ userType: 'journo' }} onClick={() => setIsLoginMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Journalist Login
                          </Link>
                           <Link to="/login" state={{ userType: 'site' }} onClick={() => setIsLoginMenuOpen(false)} className="block px-4 py-2 text-sm text-white hover:bg-black/50">
                            Site Admin Login
                          </Link>
                        </div>
                      )}
                    </div>
                </div>
              )}
            </div>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <div className="px-2 mb-2">
                 <button
                    onClick={() => { setIsSearchOpen(true); closeMenu(); }}
                    className="relative w-full text-left bg-bolavision-grey border border-gray-700 rounded-full py-2 pl-10 pr-4 text-sm text-gray-400"
                >
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                    Search...
                </button>
              </div>
              <NavLink to="/" className={getMobileNavLinkClass} onClick={closeMenu} end>Home</NavLink>
              <NavLink to="/fixtures" className={getMobileNavLinkClass} onClick={closeMenu}>Fixtures & Results</NavLink>
              <NavLink to="/international-fixtures" className={getMobileNavLinkClass} onClick={closeMenu}>International</NavLink>
              <NavLink to="/tournaments" className={getMobileNavLinkClass} onClick={closeMenu}>Tournaments</NavLink>
              <NavLink to="/teams" className={getMobileNavLinkClass} onClick={closeMenu}>Teams</NavLink>
              <NavLink to="/standings" className={getMobileNavLinkClass} onClick={closeMenu}>Standings</NavLink>
              <NavLink to="/news" className={getMobileNavLinkClass} onClick={closeMenu}>News & Blog</NavLink>
              <NavLink to="/live" className={getMobileNavLinkClass} onClick={closeMenu}>Live Matches</NavLink>
              <NavLink to="/broadcast" className={getMobileNavLinkClass} onClick={closeMenu}>Broadcast</NavLink>
              <NavLink to="/player-of-the-week" className={getMobileNavLinkClass} onClick={closeMenu}>Player of the Week</NavLink>

               {user ? (
                <div className="pt-2 border-t border-gray-700 mt-2">
                  <NavLink to="/dashboard" onClick={closeMenu} className="w-full text-left bg-bolavision-grey text-white font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm block">
                    Dashboard
                  </NavLink>
                  <button onClick={() => { logout(); closeMenu(); }} className="w-full text-left bg-red-600 text-white font-bold py-2 px-3 rounded-md hover:bg-red-500 transition-colors duration-300 text-sm mt-2">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="pt-2 border-t border-gray-700 mt-2 space-y-1">
                    <p className="px-3 py-1 text-xs text-gray-400 font-semibold uppercase">New Accounts</p>
                    <Link to="/signup" onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md bg-bolavision-gold text-black hover:bg-yellow-300 transition-colors duration-300 text-sm">
                      Sign Up as a Fan
                    </Link>
                    <Link to="/register" state={{ formType: 'club' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                      Register a Club
                    </Link>
                    <Link to="/register" state={{ formType: 'league' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                      Register a League
                    </Link>
                     <Link to="/register" state={{ formType: 'journo' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                      Register as a Journalist
                    </Link>
                  <div className="border-t border-gray-700 my-2 !mt-3 !mb-2"></div>
                  <p className="px-3 py-1 text-xs text-gray-400 font-semibold uppercase">Logins</p>
                   <Link to="/login" state={{ userType: 'fan' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                    Fan Login
                  </Link>
                  <Link to="/login" state={{ userType: 'club' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                    Club Admin Login
                  </Link>
                  <Link to="/login" state={{ userType: 'league' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                    League Admin Login
                  </Link>
                   <Link to="/login" state={{ userType: 'journo' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                    Journalist Login
                  </Link>
                   <Link to="/login" state={{ userType: 'site' }} onClick={closeMenu} className="block w-full text-left font-bold py-2 px-3 rounded-md hover:bg-gray-700 transition-colors duration-300 text-sm">
                    Site Admin Login
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
      {isSearchOpen && <Search onClose={() => setIsSearchOpen(false)} />}
    </>
  );
};

export default Header;