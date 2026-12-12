import { ChatOpenAI } from "@langchain/openai";

const model = new ChatOpenAI({ model: "gpt-5.1-2025-11-13" });

/** Translates a customer's message to English, so any agent can read it. */
export async function toEnglish(text: string): Promise<string> {
  const reply = await model.invoke(`Translate to English. Keep names and order numbers as they are:\n\n${text}`);
  return String(reply.content);
}
