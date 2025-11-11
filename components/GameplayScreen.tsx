
import React from 'react';
import type { ScreenProps } from '../types';
import { PlayIcon } from './icons/PlayIcon';
import { TargetIcon } from './icons/TargetIcon';
import { ReplayIcon } from './icons/ReplayIcon';

const GameplayStep: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start gap-4">
        <div className="mt-1 text-green-500 flex-shrink-0">{icon}</div>
        <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-gray-300 mt-1">{children}</p>
        </div>
    </div>
);

export const GameplayScreen: React.FC<ScreenProps> = ({ onNavigate }) => {
  return (
    <div className="h-full w-full flex justify-center items-center p-4 md:p-8 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center max-w-6xl mx-auto">
        <div className="relative w-full aspect-square max-w-md mx-auto lg:mx-0">
            <img src="https://picsum.photos/seed/phonegolf/600/600" alt="Gameplay" className="rounded-3xl shadow-2xl object-cover w-full h-full" />
        </div>
        <div className="flex flex-col gap-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center lg:text-left">Master Your Shot</h2>
          <div className="flex flex-col gap-6">
            <GameplayStep icon={<PlayIcon />} title="Practice Shots">
              Warm up and learn the hole. Use your free practice shots to find the perfect line and power.
            </GameplayStep>
            <GameplayStep icon={<TargetIcon />} title="The Best Shot">
              This is it. Your one shot that counts towards the daily score. Make it your absolute best.
            </GameplayStep>
            <GameplayStep icon={<ReplayIcon />} title="The Mulligan">
              Not happy with your Best Shot? Use a Mulligan to take it again. A second chance at glory.
            </GameplayStep>
          </div>
          <div className="text-center lg:text-left">
            <button
                onClick={() => onNavigate(3)}
                className="mt-6 text-green-400 font-semibold hover:text-white transition-colors"
            >
                How to get more shots? →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
