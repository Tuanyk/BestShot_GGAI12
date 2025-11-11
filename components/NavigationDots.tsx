
import React from 'react';

interface NavigationDotsProps {
  count: number;
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export const NavigationDots: React.FC<NavigationDotsProps> = ({ count, activeIndex, onNavigate }) => {
  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 pr-4 md:pr-6 z-50">
      <div className="flex flex-col gap-3">
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            onClick={() => onNavigate(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeIndex === index ? 'bg-green-500 scale-125' : 'bg-gray-600 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
