
import React, { useState } from 'react';
import type { ScreenProps } from '../types';
import { AppleIcon } from './icons/AppleIcon';
import { GooglePlayIcon } from './icons/GooglePlayIcon';

export const SignupScreen: React.FC<ScreenProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log('Email submitted:', email);
      setSubmitted(true);
    }
  };

  return (
    <div className="h-full w-full flex flex-col justify-center items-center p-8 bg-gradient-to-t from-green-900 via-gray-900 to-gray-900 text-center">
      <div className="max-w-xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold">Be the First to Play</h2>
        <p className="mt-4 text-lg text-gray-300">
          Best Shot is launching soon. Join our beta list to get notified the second it drops and receive exclusive early-player rewards.
        </p>

        {submitted ? (
          <div className="mt-8 bg-green-500/20 text-green-300 py-4 px-6 rounded-lg">
            <h3 className="font-bold text-xl">Thanks for signing up!</h3>
            <p>We'll see you on the course soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
              className="w-full sm:w-auto flex-grow bg-gray-800 text-white placeholder-gray-500 px-4 py-3 rounded-md border-2 border-gray-700 focus:border-green-500 focus:ring-0 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto bg-green-500 hover:bg-green-400 text-gray-900 font-bold py-3 px-6 rounded-md transition-transform transform hover:scale-105"
            >
              Notify Me
            </button>
          </form>
        )}
        <div className="mt-12">
            <p className="text-gray-400 mb-4">Coming soon to</p>
            <div className="flex justify-center items-center gap-4">
                <div className="flex items-center gap-2 bg-gray-800 py-2 px-4 rounded-lg opacity-60">
                    <AppleIcon />
                    <div>
                        <div className="text-xs text-left">Download on the</div>
                        <div className="text-lg font-semibold leading-tight">App Store</div>
                    </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-800 py-2 px-4 rounded-lg opacity-60">
                    <GooglePlayIcon />
                    <div>
                        <div className="text-xs text-left">GET IT ON</div>
                        <div className="text-lg font-semibold leading-tight">Google Play</div>
                    </div>
                </div>
            </div>
        </div>
        <button
            onClick={() => onNavigate(0)}
            className="mt-12 text-gray-400 hover:text-white text-sm"
        >
            Back to Top
        </button>
      </div>
    </div>
  );
};
