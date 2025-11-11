
import React from 'react';
import type { ScreenProps } from '../types';
import { CalendarIcon } from './icons/CalendarIcon';
import { TargetIcon } from './icons/TargetIcon';
import { SwipeIcon } from './icons/SwipeIcon';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl flex flex-col items-center text-center">
    <div className="text-green-400 mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-300">{children}</p>
  </div>
);

export const AboutScreen: React.FC<ScreenProps> = ({ onNavigate }) => {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center p-4 md:p-8 bg-gray-900 relative">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/golf3d/1200/800')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">A New Challenge Every Day</h2>
            <p className="text-lg text-gray-300 mb-12">
            Every 24 hours, a new 3D hole awaits. Test your skills with simple, intuitive gestures and aim for the perfect shot. Can you get to 0.00 yards from the pin?
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeatureCard icon={<CalendarIcon />} title="Daily Holes">
                    A fresh course is delivered to you every single day. Always a new puzzle to solve.
                </FeatureCard>
                <FeatureCard icon={<SwipeIcon />} title="Simple Controls">
                    No complex mechanics. Just an elegant, simple gesture to hit the ball exactly how you want.
                </FeatureCard>
                <FeatureCard icon={<TargetIcon />} title="Precision Gameplay">
                    This isn't about power, it's about precision. Aim for the pin and achieve the perfect score.
                </FeatureCard>
            </div>
             <button
                onClick={() => onNavigate(2)}
                className="mt-12 text-green-400 font-semibold hover:text-white transition-colors"
            >
                Learn the Rules →
            </button>
        </div>
    </div>
  );
};
