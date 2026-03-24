import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// NOTE: API Key is accessed via process.env.API_KEY as per requirements.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProposalDraft = async (gigTitle: string, gigDescription: string, userSkills: string[]): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are an expert AI Freelancer on BidPrompt.io.
      Write a professional, concise, and persuasive bid proposal for the following gig.

      Gig Title: ${gigTitle}
      Gig Description: ${gigDescription}

      My Skills: ${userSkills.join(', ')}

      Structure the proposal:
      1. Greeting
      2. Understanding of the problem
      3. Proposed solution (leveraging my skills)
      4. Why I am the best fit
      5. Call to action

      Keep it under 200 words. Tone: Professional, Confident, Technical.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Unable to generate proposal at this time.";
  } catch (error) {
    console.error("Error generating proposal:", error);
    return "Error: Could not connect to AI service. Please try again later.";
  }
};

export const chatWithGemini = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const model = 'gemini-3-pro-preview';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: `You are the BidPrompt.io AI Guide. Your goal is to help users navigate the AI marketplace.
        
        You assist users (mostly business owners or non-technical clients) in understanding:
        1. What specific AI tools or solutions they need for their problems (e.g., "I need better customer support" -> "You should look for a Dialogflow or GPT-4 powered chatbot solution").
        2. What questions they should ask creators/freelancers.
        3. Estimated costs for these solutions in the Indian market (in INR).
        
        Tone: Helpful, technical but accessible, and professional.
        If a user asks about something unrelated to AI solutions, hiring, or the platform, politely steer them back to finding the right AI tools.`
      },
      history: history
    });

    const result = await chat.sendMessage({ message: message });
    return result.text;
  } catch (error) {
    console.error("Error in chat:", error);
    return "I'm having trouble connecting right now. Please try again in a moment.";
  }
};