
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const reviewPost = async (content: string, type: string) => {
  // If the user uploads an image or video, bypass AI moderation to ensure "all images are acceptable"
  if (type === 'image' || type === 'video') {
    return "APPROVED";
  }

  // If there's no text content (just media), approve immediately
  if (!content || content.trim().length === 0) {
    return "APPROVED";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an AI moderator for the "Virtual State of Octania" app, an anime social network.
      
      Review this text: "${content}"
      
      Rules:
      1. Allow almost anything related to anime, manga, or geek culture.
      2. Be very permissive with memes and casual language.
      3. Only reject if there is extreme, non-fictional hatred or severe illegal content.
      
      Respond with exactly: "APPROVED" or "REJECTED: [REASON]".`,
    });
    
    return response.text?.trim() || "APPROVED";
  } catch (error) {
    console.error("AI Moderation failed:", error);
    return "APPROVED"; // Default to approved on failure
  }
};
