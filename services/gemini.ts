// This file is currently unused as we switched to local OCR.
// Keeping it commented out to prevent "process is not defined" errors in browser environments
// if it gets imported by mistake.

/*
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const extractTextFromImage = async (base64Data: string, mimeType: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: "Extract all text visible in this document or image. Return ONLY the extracted text. Do not add markdown formatting like ``` or headers unless they are in the original text. Preserve the original layout structure if possible."
          }
        ]
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini Extraction Error:", error);
    throw new Error("Failed to extract text using AI.");
  }
};
*/
export {}; // Make it a module
