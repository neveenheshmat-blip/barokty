import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
let ai: GoogleGenerativeAI | null = null;
if (apiKey) {
  ai = new GoogleGenerativeAI(apiKey);
}

export const generateWigDescription = async (
  title: string,
  condition: string,
  type: string,
  length: string,
  color: string,
  keyFeatures: string
): Promise<string> => {
  if (!apiKey) {
    console.warn("Gemini API Key missing");
    return "Beautiful wig available for sale. Please contact seller for more details.";
  }

  try {
    if (!ai) {
      return "Beautiful wig available for sale. Please contact seller for more details.";
    }
    
    const prompt = `
      Write a catchy, friendly, and feminine product description for a wig being sold on a marketplace app called TAJ.
      
      Details:
      - Title: ${title}
      - Condition: ${condition}
      - Hair Type: ${type}
      - Length: ${length} inches
      - Color: ${color}
      - Key Features: ${keyFeatures}

      The tone should be excited but honest. Keep it under 100 words. Use emojis sparingly but effectively.
    `;

    const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text() || "Could not generate description.";
  } catch (error) {
    console.error("Error generating description:", error);
    return "Error generating description. Please try again.";
  }
};

export const askStylist = async (wigTitle: string, userQuestion: string): Promise<string> => {
   if (!ai) return "Our AI stylist is currently taking a coffee break. Please try again later!";

   try {
     const prompt = `
       You are a professional hair stylist and wig expert on the TAJ app.
       A user is looking at a wig titled "${wigTitle}" and asks: "${userQuestion}".
       Give a helpful, short, and friendly answer (max 2 sentences).
     `;

     const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });
     const result = await model.generateContent(prompt);
     const response = await result.response;

     return response.text() || "I'm not sure, but it looks great!";
   } catch (error) {
     return "I'm having trouble connecting to the styling server.";
   }
};