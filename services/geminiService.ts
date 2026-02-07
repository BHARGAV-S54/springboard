
import { GoogleGenAI, Type } from "@google/genai";
import { Vehicle, RouteSuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRouteOptimizations = async (origin: string, destination: string): Promise<RouteSuggestion[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Suggest 3 optimized routes from ${origin} to ${destination} for an urban mobility fleet. 
    Include ETA (minutes), distance (km), and energy savings (percentage).
    For each route, provide a 'pathCoordinates' array which is an array of 5-10 [latitude, longitude] arrays that roughly simulate a path between these locations in India.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            origin: { type: Type.STRING },
            destination: { type: Type.STRING },
            eta: { type: Type.NUMBER },
            distance: { type: Type.NUMBER },
            energySavings: { type: Type.NUMBER },
            pathType: { type: Type.STRING },
            pathCoordinates: {
              type: Type.ARRAY,
              items: {
                type: Type.ARRAY,
                items: { type: Type.NUMBER }
              }
            }
          },
          required: ["id", "origin", "destination", "eta", "distance", "energySavings", "pathType", "pathCoordinates"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return [];
  }
};

export const predictMaintenance = async (vehicle: Vehicle): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this vehicle telemetry: Name: ${vehicle.name}, Status: ${vehicle.status}, Battery: ${vehicle.battery}%, Mileage: ${vehicle.mileage}km, Speed: ${vehicle.speed}km/h, Health Score: ${vehicle.healthScore}/100. 
    Predict if it needs maintenance soon and provide a one-sentence technical reason.`,
  });

  return response.text;
};

export const getAIBookingRecommendation = async (userPreferences: string, availableVehicles: Vehicle[]): Promise<string> => {
  const vehiclesStr = availableVehicles.map(v => `${v.name} (${v.type}, ID: ${v.id})`).join(", ");
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `User wants: "${userPreferences}". Available fleet: ${vehiclesStr}. 
    Recommend the single best vehicle and explain why in two sentences. Focus on matching the user's specific request with the vehicle's strengths.`,
  });

  return response.text;
};

export const generateVehiclePlaceholderImage = async (name: string, category: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A professional, high-quality, studio-lit photo of a clean, modern ${category} named "${name}". The vehicle should be the main subject against a simple, neutral background suitable for a professional fleet management app catalog. No text in the image.` }],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed:", error);
    return null;
  }
};
