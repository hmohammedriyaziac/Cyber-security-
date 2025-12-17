import { GoogleGenAI } from "@google/genai";
import { PasswordMetrics } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSecurityAdvice = async (metrics: PasswordMetrics, entropy: number): Promise<string> => {
  const model = "gemini-2.5-flash";
  
  // Privacy Logic: We DO NOT send the actual password.
  // We only send the metrics (structure).
  const prompt = `
    Analyze a hypothetical password with the following structure (I am NOT sending the actual password for security reasons):
    - Length: ${metrics.length} characters
    - Contains Lowercase: ${metrics.hasLower}
    - Contains Uppercase: ${metrics.hasUpper}
    - Contains Numbers: ${metrics.hasNumber}
    - Contains Symbols: ${metrics.hasSymbol}
    - Estimated Entropy: ${entropy} bits.

    Act as a friendly but cynical "White Hat Hacker". 
    1. Give it a funny "Hacker Rating" title (e.g., "Swiss Cheese", "Fort Knox").
    2. Explain briefly why this structure is weak or strong against modern brute-force hardware (GPUs).
    3. Provide one actionable tip to improve it.
    
    Keep the response concise (under 100 words). Format as plain text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text || "Could not generate analysis.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "System offline. Unable to reach security mainframe for analysis.";
  }
};
