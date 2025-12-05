import { GoogleGenAI } from "@google/genai";
import { CAMPAIGN_DATA } from '../constants';

const apiKey = process.env.API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateMarketingContent = async (prompt: string): Promise<string> => {
  if (!ai) {
    throw new Error("API Key is missing. Please select a paid API key to use the AI features.");
  }

  const systemContext = `
    You are an expert Digital Marketing Strategist for the brand 'Dilady' (@diladyoficial).
    You are currently working on the campaign: "${CAMPAIGN_DATA.name}".
    
    Campaign Concept: ${CAMPAIGN_DATA.concept}
    
    Target Personas:
    ${CAMPAIGN_DATA.personas.map(p => `- ${p.name}: ${p.description} (Line: ${p.productLine})`).join('\n')}
    
    Tone of Voice: Inclusive, comfortable, welcoming, yet confident and sensual when appropriate. Use terms like "Respeito ao corpo feminino".
    
    Your goal is to help the user write captions, ad copies, video scripts, or strategy ideas based on the user's request.
    Keep responses formatted in Markdown.
    If the user asks for Instagram content, include relevant emojis and hashtags (e.g., #SeuCorpoSuaDilady).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemContext,
        temperature: 0.7,
      }
    });

    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate content. Please try again.");
  }
};
