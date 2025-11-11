
import React from 'react';
import type { ScreenProps } from '../types';
import { PlayIcon } from './icons/PlayIcon';

export const HeroScreen: React.FC<ScreenProps> = ({ onNavigate }) => {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center p-8 bg-gradient-to-br from-green-900 via-gray-900 to-gray-900 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/golfcourse/1200/800')] bg-cover bg-center opacity-10"></div>
      <div className="relative z-10">
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white drop-shadow-lg">
          Best Shot
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-green-300 max-w-xl mx-auto">
          Your Daily Shot at Glory. The ultimate closest-to-the-pin challenge.
        </p>
        <button
          onClick={() => onNavigate(1)}
          className="mt-12 inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-gray-900 font-bold py-4 px-8 rounded-full text-lg transition-transform transform hover:scale-105 shadow-2xl"
        >
          <PlayIcon />
          See How It Works
        </button>
      </div>
    </div>
  );
};
