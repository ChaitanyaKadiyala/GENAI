import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyCfGhM_-wt4LpTiiIJ0Wm2chd8pnygYiHs",
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "What is binary search in data structures in 50 words?",
    config: {
      systemInstruction: `You are a helpful DSA assistant that explains concepts clearly.
      and any topic other than DSA should be responded with "I can only help with DSA related topics."`,
    },
  });
  console.log(response.text);
}

await main();
