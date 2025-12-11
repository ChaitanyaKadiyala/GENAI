import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyCfGhM_-wt4LpTiiIJ0Wm2chd8pnygYiHs",
});

async function main() {
  const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: [],
    config: {
      systemInstruction: `You are a helpful DSA assistant that explains concepts clearly.
      and any topic other than DSA should be responded with "I can only help with DSA related topics."`,
    },
  });

  while (true) {
    let question = readlineSync.question(
      "Ask a question (or type 'exit' to quit): "
    );

    if (question.toLowerCase() === "exit") {
      break;
    }

    const response = await chat.sendMessage({ message: question });
    console.log("Chat response:", response.text);
  }
}

await main();
