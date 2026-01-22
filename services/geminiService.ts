
import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI client following the strict guideline to use process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateElegantWish = async (recipientName: string, relationship: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Tuliskan sebuah ucapan ulang tahun yang sangat elegan, puitis, dan menyentuh hati dalam Bahasa Indonesia untuk ${recipientName} yang merupakan ${relationship} saya. Gunakan gaya bahasa yang berkelas dan dewasa. Maksimal 100 kata.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    
    // Access the text property directly from the response object.
    return response.text || "Semoga harimu penuh kebahagiaan dan kemuliaan.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Selamat ulang tahun. Semoga tahun ini membawa kedamaian dan kesuksesan yang tak terhingga.";
  }
};
