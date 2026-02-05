 import type { VercelRequest, VercelResponse } from '@vercel/node';
 
 const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
 
 export default async function handler(req: VercelRequest, res: VercelResponse) {
   // Only allow POST requests
   if (req.method !== 'POST') {
     return res.status(405).json({ error: 'Method not allowed' });
   }
 
   const { topic, gradeLevel } = req.body;
 
   if (!topic || !gradeLevel) {
     return res.status(400).json({ error: 'Missing topic or gradeLevel' });
   }
 
   const apiKey = process.env.API_KEY;
 
   if (!apiKey) {
     console.error('API_KEY environment variable is not set');
     return res.status(500).json({ error: 'Server configuration error' });
   }
 
   const prompt = `You are a world-class educator creating flashcards for a ${gradeLevel} student.
 
 Topic: "${topic}"
 
 Generate exactly 6 flashcards. Each flashcard must have:
 1. "question": A clear, thought-provoking question about the topic
 2. "explanation": A thorough but age-appropriate explanation (2-3 sentences)
 3. "tip": A memorable study tip or mnemonic device
 4. "realLifeExample": A relatable real-world example for a ${gradeLevel} student
 5. "visualPrompt": A brief description for an educational illustration
 
 IMPORTANT: Return ONLY a valid JSON array with exactly 6 objects. No markdown, no code blocks, no extra text.
 
 Example format:
 [
   {
     "question": "What is photosynthesis?",
     "explanation": "Photosynthesis is the process by which plants convert sunlight into food...",
     "tip": "Remember: Photo = light, Synthesis = making. Plants make food from light!",
     "realLifeExample": "When you see a plant on your windowsill reaching toward the sun...",
     "visualPrompt": "A diagram showing a plant absorbing sunlight and producing oxygen"
   }
 ]`;
 
   try {
     const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
       },
       body: JSON.stringify({
         contents: [
           {
             parts: [{ text: prompt }]
           }
         ],
         generationConfig: {
           temperature: 0.7,
           topK: 40,
           topP: 0.95,
           maxOutputTokens: 4096,
         }
       })
     });
 
     if (!response.ok) {
       const errorData = await response.text();
       console.error('Gemini API error:', response.status, errorData);
       return res.status(response.status).json({ error: 'Failed to generate flashcards' });
     }
 
     const data = await response.json();
     
     // Extract the text response from Gemini
     const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text;
     
     if (!textContent) {
       console.error('No content in Gemini response:', data);
       return res.status(500).json({ error: 'Invalid response from AI' });
     }
 
     // Clean and parse the JSON response
     let cleanedText = textContent.trim();
     
     // Remove markdown code blocks if present
     if (cleanedText.startsWith('```json')) {
       cleanedText = cleanedText.slice(7);
     } else if (cleanedText.startsWith('```')) {
       cleanedText = cleanedText.slice(3);
     }
     if (cleanedText.endsWith('```')) {
       cleanedText = cleanedText.slice(0, -3);
     }
     cleanedText = cleanedText.trim();
 
     const flashcards = JSON.parse(cleanedText);
     
     if (!Array.isArray(flashcards)) {
       return res.status(500).json({ error: 'Invalid flashcard format from AI' });
     }
 
     return res.status(200).json(flashcards);
   } catch (error) {
     console.error('Error generating flashcards:', error);
     return res.status(500).json({ error: 'Failed to generate flashcards' });
   }
 }