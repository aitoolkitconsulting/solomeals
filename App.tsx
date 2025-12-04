import React, { useState } from 'react';
import { Onboarding } from './components/Onboarding';
import { MealGenerator } from './components/MealGenerator';
import { SwipeableMealStack } from './components/SwipeableMealStack';
import { UserProfile, MealRequest, MealResponse, GeneratedMeal } from './types';
import { generateMeals } from './services/geminiService';
import { Utensils, RefreshCw, AlertCircle, Smartphone, X } from 'lucide-react';

const App: React.FC = () => {
  // State for app flow
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [mealResponse, setMealResponse] = useState<MealResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showGenerator, setShowGenerator] = useState(true);
  const [showQR, setShowQR] = useState(false);

  const handleOnboardingComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
  };

  const handleMealRequest = async (request: MealRequest) => {
    if (!profile) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const response = await generateMeals(profile, request);
      setMealResponse(response);
      setShowGenerator(false);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = (meal: GeneratedMeal) => {
    if (!profile) return;
    setProfile({
      ...profile,
      likedMeals: [...profile.likedMeals, meal.name]
    });
  };

  const handleDislike = (meal: GeneratedMeal) => {
    if (!profile) return;
    setProfile({
      ...profile,
      dislikedMeals: [...profile.dislikedMeals, meal.name]
    });
  };

  const resetSearch = () => {
    setShowGenerator(true);
    setMealResponse(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-20 pt-safe-top font-sans selection:bg-rose-100">
      
      {!profile ? (
        <div className="min-h-screen">
           <Onboarding onComplete={handleOnboardingComplete} onShowQR={() => setShowQR(true)} />
        </div>
      ) : (
        <>
          {/* Sticky Header with safe area padding for mobile status bars */}
          <header className="bg-white/90 backdrop-blur-md sticky top-0 z-10 border-b border-stone-200 px-4 py-3 flex items-center justify-between shadow-sm pt-safe-top">
            <div className="flex items-center gap-2">
              <div className="bg-rose-500 text-white p-1.5 rounded-lg">
                <Utensils size={20} />
              </div>
              <span className="font-bold text-stone-700 hidden xs:block">Easy Solo Meals+</span>
            </div>
            
            <div className="flex items-center gap-2">
                {!showGenerator && (
                    <button 
                        onClick={resetSearch}
                        className="text-sm font-semibold text-rose-500 flex items-center gap-1 hover:text-rose-600 mr-2"
                    >
                        <RefreshCw size={14} /> New Search
                    </button>
                )}
                
                <button
                  onClick={() => setShowQR(true)}
                  className="bg-stone-100 text-stone-600 px-3 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 hover:bg-stone-200 transition-colors"
                >
                  <Smartphone size={16} />
                  <span>Get App</span>
                </button>
            </div>
          </header>

          <main className="max-w-xl mx-auto p-4 space-y-6">
            
            {/* Error State */}
            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 border border-red-100">
                    <AlertCircle size={20} />
                    <p className="text-sm">{error}</p>
                </div>
            )}

            {/* Generator Form */}
            {showGenerator && (
              <div className="animate-fade-in">
                  <div className="mb-4">
                      <h2 className="text-xl font-bold text-stone-800">Hi! What are we eating?</h2>
                      <p className="text-sm text-stone-500">I'll find something simple for you.</p>
                  </div>
                  <MealGenerator isLoading={isLoading} onRequest={handleMealRequest} />
              </div>
            )}

            {/* Results with Swipe Mode */}
            {!showGenerator && mealResponse && (
              <div className="animate-fade-in space-y-6">
                
                {/* AI Greeting */}
                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-emerald-800 text-sm font-medium flex gap-2">
                  <span className="text-lg">✨</span> 
                  <span>{mealResponse.greeting}</span>
                </div>

                <SwipeableMealStack 
                  meals={mealResponse.meals} 
                  onLike={handleLike}
                  onDislike={handleDislike}
                  onReset={resetSearch}
                />

              </div>
            )}
          </main>
        </>
      )}

      {/* QR Code Modal - Rendered globally */}
      {showQR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative">
            <button 
              onClick={() => setShowQR(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 p-1"
            >
              <X size={24} />
            </button>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto text-rose-500 mb-2">
                <Smartphone size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-800">Get the Mobile App</h3>
              <p className="text-stone-500 text-sm">
                Scan this code with your phone camera to open the app on your mobile device.
              </p>
              
              <div className="bg-white p-2 rounded-xl border-2 border-stone-100 inline-block">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&format=svg&color=fb7185&data=${encodeURIComponent(window.location.href)}`} 
                  alt="QR Code" 
                  className="w-48 h-48"
                />
              </div>

              <div className="text-xs text-stone-400 bg-stone-50 p-3 rounded-lg text-left space-y-2">
                <p><strong>To Install:</strong></p>
                <p>1. Open link on your phone.</p>
                <p>2. Tap <strong>Share</strong> (iOS) or <strong>Menu</strong> (Android).</p>
                <p>3. Select <strong>Add to Home Screen</strong>.</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;