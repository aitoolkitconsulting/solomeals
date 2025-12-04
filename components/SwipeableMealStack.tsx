import React, { useState } from 'react';
import { GeneratedMeal } from '../types';
import { MealCard } from './MealCard';
import { Heart, X, RefreshCw } from 'lucide-react';

interface SwipeableMealStackProps {
  meals: GeneratedMeal[];
  onLike: (meal: GeneratedMeal) => void;
  onDislike: (meal: GeneratedMeal) => void;
  onReset: () => void;
}

export const SwipeableMealStack: React.FC<SwipeableMealStackProps> = ({ meals, onLike, onDislike, onReset }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedMeals, setLikedMeals] = useState<GeneratedMeal[]>([]);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const currentMeal = meals[currentIndex];
  const isFinished = currentIndex >= meals.length;

  const handleSwipe = (dir: 'left' | 'right') => {
    setDirection(dir);
    
    // Delay to allow animation
    setTimeout(() => {
      if (dir === 'right') {
        onLike(currentMeal);
        setLikedMeals(prev => [...prev, currentMeal]);
      } else {
        onDislike(currentMeal);
      }
      setCurrentIndex(prev => prev + 1);
      setDirection(null);
    }, 200);
  };

  if (isFinished) {
    return (
      <div className="animate-fade-in text-center space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <h3 className="text-2xl font-bold text-stone-800 mb-2">That's the menu!</h3>
          <p className="text-stone-500 mb-6">Here are the meals you liked:</p>
          
          {likedMeals.length > 0 ? (
            <div className="space-y-4 text-left">
              {likedMeals.map((meal, idx) => (
                <div key={idx} className="bg-rose-50 border border-rose-100 p-4 rounded-xl">
                  <div className="font-bold text-rose-700">{meal.name}</div>
                  <div className="text-xs text-rose-500 mt-1">Prep: {meal.prepTime}</div>
                  <div className="mt-2 text-sm text-stone-600 line-clamp-2">{meal.whyItWorks}</div>
                  <div className="mt-2 pt-2 border-t border-rose-100 text-xs font-semibold text-rose-400">
                    See full recipe below ↓
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-stone-400 italic py-4">
              You didn't swipe right on anything. <br/>
              Want to start over?
            </div>
          )}
          
          <div className="mt-8 flex gap-2 justify-center">
            <button 
              onClick={onReset}
              className="flex items-center gap-2 px-6 py-3 bg-stone-800 text-white rounded-full font-semibold hover:bg-stone-700 transition-colors"
            >
              <RefreshCw size={18} /> Start Over
            </button>
          </div>
        </div>

        {/* Display full details of liked meals if any */}
        {likedMeals.length > 0 && (
          <div className="space-y-4 pt-4 text-left">
            <h4 className="text-lg font-bold text-stone-700 px-2">Recipes</h4>
            {likedMeals.map((meal, index) => (
              <MealCard key={index} meal={meal} index={index} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-md mx-auto h-[600px] md:h-auto">
      <div className="text-center mb-4 text-stone-400 text-sm">
        Swipe Right to Like • Swipe Left to Skip
      </div>
      
      <div className={`transition-transform duration-300 transform ${
          direction === 'left' ? '-translate-x-20 opacity-0 rotate-[-10deg]' : 
          direction === 'right' ? 'translate-x-20 opacity-0 rotate-[10deg]' : ''
        }`}>
        <MealCard meal={currentMeal} index={currentIndex} />
      </div>

      <div className="flex justify-center gap-6 mt-6">
        <button
          onClick={() => handleSwipe('left')}
          className="w-16 h-16 bg-white border-2 border-stone-200 text-stone-400 rounded-full flex items-center justify-center shadow-sm hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-all active:scale-95"
        >
          <X size={32} />
        </button>
        <button
          onClick={() => handleSwipe('right')}
          className="w-16 h-16 bg-white border-2 border-emerald-200 text-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-100 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all active:scale-95"
        >
          <Heart size={32} fill="currentColor" />
        </button>
      </div>
      
      <div className="text-center mt-6">
          <span className="text-xs font-bold text-stone-300 uppercase tracking-widest">
            Option {currentIndex + 1} of {meals.length}
          </span>
      </div>
    </div>
  );
};