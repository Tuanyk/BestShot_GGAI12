
import React from 'react';
import type { ScreenProps } from '../types';
import { TeeIcon } from './icons/TeeIcon';

const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-gray-800/60 backdrop-blur-sm p-6 rounded-lg text-center">
        <div className="text-green-400 text-4xl mb-4 w-12 h-12 mx-auto flex items-center justify-center">{icon}</div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-gray-300">{children}</p>
    </div>
);

export const FeaturesScreen: React.FC<ScreenProps> = ({ onNavigate }) => {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center p-4 md:p-8 bg-gray-900 relative">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/golfgreen/1200/800')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">More Shots, More Fun</h2>
            <p className="text-lg text-gray-300 mb-12">
                Run out of practice shots or need another mulligan? We've got you covered.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FeatureItem icon={<TeeIcon />} title="Use 'Tees'">
                    Our in-app currency. Exchange Tees for more practice shots or a crucial mulligan. Practice shots cost less than a mulligan!
                </FeatureItem>
                 <FeatureItem icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8L7 4z" /></svg>
                 } title="Watch an Ad">
                    Don't have Tees? Watch a short ad to earn another practice shot and get back in the game.
                </FeatureItem>
            </div>
             <button
                onClick={() => onNavigate(4)}
                className="mt-12 bg-green-500 hover:bg-green-400 text-gray-900 font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105"
            >
                I'm Ready!
            </button>
        </div>
    </div>
  );
};
