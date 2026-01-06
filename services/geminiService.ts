
import { GoogleGenAI } from "@google/genai";
import { ConversionMode, IllustrationResult } from "../types";
import { getPrompt } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async convertToIllustration(
    base64Image: string, 
    mode: ConversionMode,
    mimeType: string,
    isTransparent: boolean = false
  ): Promise<IllustrationResult> {
    const prompt = getPrompt(mode, isTransparent);
    
    try {
      // Re-initialize to ensure the latest API key is used
      const aiInstance = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await aiInstance.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      let generatedImageUrl = '';
      
      if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            generatedImageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      }

      if (!generatedImageUrl) {
        throw new Error("Tidak ada bagian ilustrasi yang ditemukan dalam respons model.");
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      
      return {
        imageUrl: generatedImageUrl,
        mode: mode,
        timestamp: timestamp
      };

    } catch (error: any) {
      console.error("Gemini Conversion Error:", error);
      throw new Error(error.message || "Gagal mengonversi gambar. Silakan coba lagi.");
    }
  }
}

export const geminiService = new GeminiService();
