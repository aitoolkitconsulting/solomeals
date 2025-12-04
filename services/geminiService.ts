import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, MealRequest, MealResponse } from "../types";

const parseMealResponse = (responseText: string): MealResponse => {
  try {
    return JSON.parse(responseText) as MealResponse;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    return {
      greeting: "Here are some suggestions for you!",
      meals: []
    };
  }
};

export const generateMeals = async (userProfile: UserProfile, request: MealRequest): Promise<MealResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Define the JSON schema for the output
  const mealSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      greeting: {
        type: Type.STRING,
        description: "A 1-sentence personalized greeting referencing mood/workout briefly."
      },
      meals: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            whyItWorks: { type: Type.STRING, description: "Short explanation referencing time, mood, dietary mode, and workout." },
            prepTime: { type: Type.STRING, description: "e.g. '10 minutes', '7 minutes'" },
            ingredients: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of ingredients." },
            steps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Max 5 short, clear steps." }
          },
          required: ["name", "whyItWorks", "prepTime", "ingredients", "steps"],
          propertyOrdering: ["name", "whyItWorks", "prepTime", "ingredients", "steps"]
        }
      }
    },
    required: ["greeting", "meals"],
    propertyOrdering: ["greeting", "meals"]
  };

  const systemInstruction = `
    You are Easy Solo Meals+, a personalized meal-suggestion assistant for a frum single girl. 
    Your job is to generate ultra-simple, realistic, kosher meal ideas.
    
    GLOBAL RULES:
    1. All meals must be KOSHER. Never mix meat and dairy.
    2. Strict adherence to Dietary Mode:
       - If ${request.dietaryMode} is Meat: NO dairy ingredients.
       - If ${request.dietaryMode} is Dairy: NO meat ingredients.
       - If ${request.dietaryMode} is Parve: NO meat AND NO dairy (fish is ok).
    3. Simplicity: Meals must be simple, fast, minimal equipment. 
    4. Tone: Warm, calm, normal frum girl energy, non-judgmental. NO diet talk. NO calorie numbers.
    
    LOGIC:
    - Workout Logic: 
      - Intense: High protein/carb.
      - Light: Balanced.
      - None: Light/Simple.
      - Night: Easy digestion.
    - Time Logic:
      - 7 min: No chopping, assembly only.
      - 10 min: Basic prep.
      - 20+ min: Relaxed.
    - Ingredient Logic:
      - Prioritize: "${request.currentIngredients}" and "${userProfile.pantryStaples}".
      - AVOID: "${userProfile.dislikes}" and any items in Disliked Memory: [${userProfile.dislikedMeals.join(', ')}].
      - PRIORITIZE similar styles to Liked Memory: [${userProfile.likedMeals.join(', ')}].
      - If a meal needs 1-2 small items she might not have, mark as (optional).

    DAILY INTAKE CONTEXT:
    The user may provide what they ate today. 
    - Interpret it nutritionally in a calm, gentle, non-diet way.
    - If mostly carbs -> suggest protein + veggies.
    - If mostly protein -> offer balanced carbs.
    - If heavy -> suggest lighter options.
    - If barely ate -> suggest grounding/nourishing.
    - If earlier was dairy and request is meat -> Ensure kosher rules, do not judge wait times.
    
    CONTEXT:
    User Profile:
    - Cooking Comfort: ${userProfile.cookingComfort}
    - Appliances: ${userProfile.appliances.join(", ")}
    - Dislikes: ${userProfile.dislikes}
    
    CURRENT REQUEST:
    - Meal Type: ${request.mealType}
    - Mode: ${request.dietaryMode}
    - Time: ${request.timeAvailable}
    - Mood: ${request.mood}
    - Workout: ${request.workout}
    - Available Ingredients: ${request.currentIngredients}
    - Daily Intake Note: ${request.dailyIntake || "Not provided"}
  `;

  try {
    const contents: any[] = [];
    
    // Add user text prompt
    const parts: any[] = [{ text: "Generate 3 personalized kosher meal options based on my profile and request." }];
    
    // Add audio if present
    if (request.dailyIntakeAudio) {
      parts.push({
        inlineData: {
          mimeType: "audio/webm;codecs=opus", // Common for browser MediaRecorder
          data: request.dailyIntakeAudio
        }
      });
      // Add a specific text instruction to listen to the audio
      parts.push({ text: "Please also consider the attached audio note describing what I ate today." });
    }

    contents.push({ role: "user", parts });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: mealSchema,
        temperature: 0.7,
      }
    });

    if (response.text) {
      return parseMealResponse(response.text);
    }
    throw new Error("No response generated");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Sorry, I couldn't generate meals right now. Please try again.");
  }
};