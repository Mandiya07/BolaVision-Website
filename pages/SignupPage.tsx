import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { OfficialBolaVisionLogo } from '../components/icons/OfficialBolaVisionLogo';

const SignupPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError('');
    // In a real app, you'd handle loading states, etc.
    signup(name, email, password);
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
          </div>
          <h2 className="text-center text-3xl font-extrabold text-white">
            Create Your Fan Account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="name" className="sr-only">Full Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required className={inputClasses} placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input id="email-address" name="email" type="email" autoComplete="email" required className={inputClasses} placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input id="password" name="password" type="password" autoComplete="new-password" required className={inputClasses} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
             <div>
              <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
              <input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" required className={inputClasses} placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>
          </div>

          {error && <p className="text-sm text-red-500 text-center">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-black bg-bolavision-gold hover:bg-yellow-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bolavision-grey focus:ring-yellow-400"
            >
              Sign up
            </button>
          </div>
        </form>
         <div className="text-sm text-center">
            <Link to="/login" className="font-medium text-bolavision-gold hover:text-yellow-300">
                Already have an account? Log in
            </Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;