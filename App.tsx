
import React, { useState, useCallback } from 'react';
import { HeroScreen } from './components/HeroScreen';
import { AboutScreen } from './components/AboutScreen';
import { GameplayScreen } from './components/GameplayScreen';
import { FeaturesScreen } from './components/FeaturesScreen';
import { SignupScreen } from './components/SignupScreen';
import { NavigationDots } from './components/NavigationDots';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState(0);

  const screens = [
    HeroScreen,
    AboutScreen,
    GameplayScreen,
    FeaturesScreen,
    SignupScreen,
  ];

  const handleNavigate = useCallback((screenIndex: number) => {
    if (screenIndex >= 0 && screenIndex < screens.length) {
      setCurrentScreen(screenIndex);
    }
  }, [screens.length]);

  return (
    <div className="bg-gray-900 h-screen w-full font-sans text-white overflow-hidden">
      <div
        className="h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateY(-${currentScreen * 100}vh)` }}
      >
        {screens.map((ScreenComponent, index) => (
          <div key={index} className="h-screen w-full">
            <ScreenComponent onNavigate={handleNavigate} />
          </div>
        ))}
      </div>

      <NavigationDots
        count={screens.length}
        activeIndex={currentScreen}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default App;
