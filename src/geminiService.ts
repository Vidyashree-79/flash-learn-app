 import { FlashcardData } from "./types";
 
 /**
  * 🛡️ SECURE MODE - Vercel Serverless Function
  * --------------------------------------------
  * Your API key is now safely stored on the server.
  * The frontend only calls /api/generate - no secrets exposed!
  */
 
 export const generateFlashcards = async (topic: string, gradeLevel: string): Promise<FlashcardData[]> => {
   try {
     const response = await fetch('/api/generate', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ topic, gradeLevel })
     });
     
     if (!response.ok) {
       const errData = await response.json().catch(() => ({ error: 'Unknown error' }));
       throw new Error(errData.error || `Request failed with status ${response.status}`);
     }
     
     const data = await response.json();
     
     // Add unique IDs to each flashcard
     return data.map((item: any, index: number) => ({
       ...item,
       id: `card-${Date.now()}-${index}`
     }));
   } catch (error: any) {
     console.error("API Error:", error.message);
     
     // Check if it's a network error (serverless function not available)
     if (error.message.includes('fetch') || error.message.includes('network')) {
       throw new Error("Backend not available. Please deploy to Vercel first.");
     }
     
     throw error;
   }
 };
 
 export const generateCardImage = async (visualPrompt: string): Promise<string> => {
   // Placeholder image generation
   return `https://picsum.photos/seed/${encodeURIComponent(visualPrompt)}/400/300`;
 };
