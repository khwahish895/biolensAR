
import { GoogleGenAI, Type } from "@google/genai";
import { SpeciesInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const identifySpecies = async (base64Image: string): Promise<SpeciesInfo> => {
  const model = 'gemini-3-flash-preview';

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image.split(',')[1],
          },
        },
        {
          text: `Identify the plant or animal in this image. 
          Provide detailed structured information including scientific name, family, safety levels, and fun facts.
          If it is a plant, include care tips. If it is an animal, include habitat information.
          Be accurate and concise.`
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          scientificName: { type: Type.STRING },
          category: { type: Type.STRING, enum: ['plant', 'animal', 'unknown'] },
          family: { type: Type.STRING },
          description: { type: Type.STRING },
          safetyLevel: { type: Type.STRING, enum: ['safe', 'caution', 'danger', 'unknown'] },
          safetyDetails: { type: Type.STRING },
          funFacts: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          careTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          habitat: { type: Type.STRING },
          confidence: { type: Type.NUMBER }
        },
        required: ["name", "scientificName", "category", "family", "description", "safetyLevel", "funFacts", "confidence"]
      },
    },
  });

  const data = JSON.parse(response.text || '{}');
  return {
    ...data,
    id: Math.random().toString(36).substring(7),
    timestamp: Date.now(),
  };
};
