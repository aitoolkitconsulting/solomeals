import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';
import { ChefHat, Check, Smartphone } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
  onShowQR: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onShowQR }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    age: '',
    height: '',
    weight: '',
    cookingComfort: 'Medium',
    appliances: ['Stove', 'Oven'],
    dislikes: '',
    pantryStaples: '',
    likedMeals: [],
    dislikedMeals: []
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleApplianceToggle = (appliance: string) => {
    setProfile(prev => {
      const apps = prev.appliances.includes(appliance)
        ? prev.appliances.filter(a => a !== appliance)
        : [...prev.appliances, appliance];
      return { ...prev, appliances: apps };
    });
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const commonAppliances = ['Microwave', 'Toaster Oven', 'Blender', 'Air Fryer', 'Crockpot', 'Food Processor'];

  return (
    <div className="flex flex-col h-full justify-center max-w-lg mx-auto p-6 animate-fade-in relative pt-12">
      
      {/* Top Right Get App Button */}
      <div className="absolute top-4 right-4">
        <button
          onClick={onShowQR}
          className="bg-white/80 backdrop-blur-sm text-stone-600 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 hover:bg-white border border-stone-200 shadow-sm transition-colors"
        >
          <Smartphone size={16} />
          <span>Get App</span>
        </button>
      </div>

      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-500">
           <ChefHat size={32} />
        </div>
        <h1 className="text-2xl font-bold text-stone-800">Welcome to Easy Solo Meals+</h1>
        <p className="text-stone-500 mt-2">Let's get you set up with meals that actually work for you.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-stone-700">Basic Info</h2>
            <div className="grid grid-cols-3 gap-3">
              <Input label="Age" name="age" type="number" value={profile.age} onChange={handleChange} placeholder="24" />
              <Input label="Height" name="height" value={profile.height} onChange={handleChange} placeholder="5'4" />
              <Input label="Weight (opt)" name="weight" value={profile.weight} onChange={handleChange} placeholder="--" />
            </div>
            <p className="text-xs text-stone-400 italic">This stays private and just helps us gauge portion sizes.</p>
            
            <Select 
              label="Cooking Comfort Level" 
              name="cookingComfort"
              value={profile.cookingComfort} 
              onChange={handleChange}
              options={[
                { value: 'Low', label: 'Low (I burn water)' },
                { value: 'Medium', label: 'Medium (Can follow a recipe)' },
                { value: 'High', label: 'High (I love cooking)' },
              ]}
            />
            
            <Button fullWidth onClick={nextStep} className="mt-4">Next: Kitchen Check</Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-stone-700">What's in your kitchen?</h2>
            
            <div className="space-y-2">
               <label className="text-sm font-medium text-stone-600">Appliances you have:</label>
               <div className="flex flex-wrap gap-2">
                 {commonAppliances.map(app => (
                   <button
                     key={app}
                     onClick={() => handleApplianceToggle(app)}
                     className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                       profile.appliances.includes(app)
                         ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                         : 'bg-white border-stone-200 text-stone-500 hover:border-stone-300'
                     }`}
                   >
                     {app}
                   </button>
                 ))}
               </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-stone-600">Things you ALWAYS have:</label>
              <textarea 
                name="pantryStaples"
                value={profile.pantryStaples}
                onChange={handleChange}
                placeholder="e.g., Eggs, pasta, feta, frozen broccoli, tuna..."
                className="p-3 rounded-xl border border-stone-200 bg-white focus:ring-2 focus:ring-rose-200 resize-none h-24 text-sm"
              />
            </div>

            <div className="flex gap-3 mt-4">
              <Button variant="outline" onClick={prevStep} className="flex-1">Back</Button>
              <Button onClick={nextStep} className="flex-1">Next: Preferences</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
             <h2 className="text-lg font-semibold text-stone-700">Almost done!</h2>
             
             <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-stone-600">Any foods you absolutely hate?</label>
              <textarea 
                name="dislikes"
                value={profile.dislikes}
                onChange={handleChange}
                placeholder="e.g., Mushrooms, cilantro, olives..."
                className="p-3 rounded-xl border border-stone-200 bg-white focus:ring-2 focus:ring-rose-200 resize-none h-24 text-sm"
              />
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" onClick={prevStep} className="flex-1">Back</Button>
              <Button onClick={() => onComplete(profile)} className="flex-1 flex items-center justify-center gap-2">
                <Check size={18} /> Finish Setup
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};