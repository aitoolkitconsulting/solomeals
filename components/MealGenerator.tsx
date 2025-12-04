import React, { useState } from 'react';
import { MealRequest, DietaryMode, MealType, TimeAvailable, WorkoutIntensity } from '../types';
import { Button } from './Button';
import { Select } from './Select';
import { AudioRecorder } from './AudioRecorder';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

interface MealGeneratorProps {
  isLoading: boolean;
  onRequest: (request: MealRequest) => void;
}

export const MealGenerator: React.FC<MealGeneratorProps> = ({ isLoading, onRequest }) => {
  const [step, setStep] = useState(1);
  const [request, setRequest] = useState<MealRequest>({
    mealType: MealType.Dinner,
    dietaryMode: DietaryMode.Dairy,
    timeAvailable: TimeAvailable.FifteenMin,
    mood: '',
    workout: WorkoutIntensity.None,
    currentIngredients: '',
    dailyIntake: '',
    dailyIntakeAudio: null
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRequest(prev => ({ ...prev, [name]: value }));
  };

  const handleModeSelect = (mode: DietaryMode) => {
    setRequest(prev => ({ ...prev, dietaryMode: mode }));
  };

  const handleAudioComplete = (base64: string | null) => {
    setRequest(prev => ({ ...prev, dailyIntakeAudio: base64 }));
  };

  const nextStep = () => setStep(2);
  const prevStep = () => setStep(1);

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-stone-100">
      
      {/* STEP 1: Basic Meal Request */}
      {step === 1 && (
        <div className="space-y-5 animate-fade-in">
          {/* Dietary Mode Selector */}
          <div>
            <label className="text-sm font-medium text-stone-600 ml-1 mb-2 block">Dietary Mode (Kosher)</label>
            <div className="flex gap-2">
              {[DietaryMode.Meat, DietaryMode.Dairy, DietaryMode.Parve].map(mode => (
                <button
                  key={mode}
                  onClick={() => handleModeSelect(mode)}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                    request.dietaryMode === mode
                      ? 'bg-stone-800 text-white shadow-md'
                      : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Meal Type"
              name="mealType"
              value={request.mealType}
              onChange={handleChange}
              options={Object.values(MealType).map(t => ({ value: t, label: t }))}
            />
            <Select
              label="Time"
              name="timeAvailable"
              value={request.timeAvailable}
              onChange={handleChange}
              options={Object.values(TimeAvailable).map(t => ({ value: t, label: t }))}
            />
          </div>

          <Select
            label="Today's Workout"
            name="workout"
            value={request.workout}
            onChange={handleChange}
            options={Object.values(WorkoutIntensity).map(t => ({ value: t, label: t }))}
          />

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-stone-600 ml-1">Current Vibe / Mood</label>
            <input
              name="mood"
              value={request.mood}
              onChange={handleChange}
              placeholder="e.g. Cold and rainy, need comfort"
              className="p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 text-stone-700 placeholder-stone-400"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-stone-600 ml-1">What ingredients do you have? (Optional)</label>
            <textarea
              name="currentIngredients"
              value={request.currentIngredients}
              onChange={handleChange}
              placeholder="e.g. Leftover rice, half a cucumber, frozen salmon..."
              className="p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 text-stone-700 placeholder-stone-400 resize-none h-20"
            />
          </div>

          <Button 
            fullWidth 
            onClick={nextStep} 
            className="flex items-center justify-center gap-2 mt-2"
          >
            Next <ArrowRight size={18} />
          </Button>
        </div>
      )}

      {/* STEP 2: Daily Intake Log */}
      {step === 2 && (
        <div className="space-y-6 animate-fade-in">
          <div className="text-center space-y-2">
            <h3 className="text-lg font-bold text-stone-800">Quick Check-in</h3>
            <p className="text-stone-500 text-sm">
              Do you want to tell me what you've eaten today so far? 
              I can help balance your next meal.
            </p>
          </div>

          <div className="space-y-4">
             <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-stone-600 ml-1">Type it out...</label>
              <textarea
                name="dailyIntake"
                value={request.dailyIntake}
                onChange={handleChange}
                placeholder="e.g. Bagel for breakfast, salad for lunch..."
                className="p-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 text-stone-700 placeholder-stone-400 resize-none h-24 text-sm"
              />
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-stone-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-2 text-stone-400">OR</span>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-stone-600 ml-1 mb-1 block">Voice Note</label>
              <AudioRecorder onRecordingComplete={handleAudioComplete} />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={prevStep} className="w-12 flex items-center justify-center px-0">
               <ArrowLeft size={20} />
            </Button>
            <Button 
              fullWidth 
              onClick={() => onRequest(request)} 
              disabled={isLoading}
              className="flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>Thinking...</>
              ) : (
                <>
                  <Sparkles size={18} /> Find Me a Meal
                </>
              )}
            </Button>
          </div>
          <div className="text-center">
             <button onClick={() => onRequest(request)} className="text-xs text-stone-400 hover:text-stone-600 underline">
               Skip & Generate
             </button>
          </div>
        </div>
      )}
    </div>
  );
};