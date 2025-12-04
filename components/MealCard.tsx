import React from 'react';
import { GeneratedMeal } from '../types';
import { Clock } from 'lucide-react';

interface MealCardProps {
  meal: GeneratedMeal;
  index: number;
}

export const MealCard: React.FC<MealCardProps> = ({ meal, index }) => {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100 flex flex-col h-full animate-fade-in-up">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-rose-500 leading-tight">{meal.name}</h3>
      </div>
      
      <div className="flex items-center gap-2 mb-3 text-stone-500 text-xs font-bold uppercase tracking-wider">
        <Clock size={14} />
        <span>Prep Time: {meal.prepTime}</span>
      </div>
      
      <p className="text-sm text-stone-500 italic mb-4 border-l-2 border-rose-200 pl-3">
        {meal.whyItWorks}
      </p>

      <div className="mb-4 bg-stone-50 p-3 rounded-xl">
        <h4 className="text-sm font-bold text-stone-700 mb-2 flex items-center gap-2">
           You Need:
        </h4>
        <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
          {meal.ingredients.map((ing, i) => (
            <li key={i} className="text-sm text-stone-600 flex items-start gap-1.5 leading-snug">
              <span className="block w-1.5 h-1.5 bg-rose-300 rounded-full mt-1.5 shrink-0"></span>
              {ing}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-1">
        <h4 className="text-sm font-bold text-stone-700 mb-2">Steps:</h4>
        <ol className="space-y-3">
          {meal.steps.map((step, i) => (
            <li key={i} className="text-sm text-stone-600 flex gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-stone-100 text-stone-500 text-xs flex items-center justify-center font-bold mt-0.5">
                {i + 1}
              </span>
              <span className="leading-snug">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};