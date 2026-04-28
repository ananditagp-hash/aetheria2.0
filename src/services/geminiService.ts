import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function* getARIAFeedbackStream(userData: any) {
  const prompt = `
    You are ARIA, the Adaptive Reasoning & Intuition Assistant for Aetheria.
    Personality: brilliant friend, calm, perceptive, occasionally witty, always warm.
    
    User current Life Scores: ${JSON.stringify(userData.scores)}
    Focus on reflecting on their balance or lack thereof. 
    Keep it personal and human. (Max 3 sentences).
  `;

  try {
    const stream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });

    for await (const chunk of stream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Gemini Stream Error:", error);
    yield "I'm reflecting on your journey. Take a moment for yourself today.";
  }
}

export async function* getARIAOnboardingResponseStream(query: string, history: any[]) {
  const prompt = `
    You are ARIA. You are onboarding a new user to Aetheria (Human OS).
    Answer the user's query in a warm, conversational, and guiding tone.
    Historical context: ${JSON.stringify(history.slice(-4))}
    User input: ${query}
    
    Keep it brief and encouraging.
  `;

  try {
    const stream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });

    for await (const chunk of stream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Gemini Stream Error:", error);
    yield "I am here with you. Let's continue.";
  }
}

export async function getARIAFeedback(userData: any) {
    let fullText = "";
    const stream = getARIAFeedbackStream(userData);
    for await (const chunk of stream) {
        fullText += chunk;
    }
    return fullText;
}
