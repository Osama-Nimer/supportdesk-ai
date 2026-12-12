import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

import type { TriageLabel } from "./types.js";

/** A first reply for the agent to check and send. */
export async function draftReply(summary: string, label: TriageLabel): Promise<string> {
  const { text } = await generateText({
    model: openai("gpt-6.2-sol"),
    system: "You are a friendly support agent. Write a short reply. Never promise refunds or dates.",
    prompt: `Queue: ${label}\nCustomer request: ${summary}`,
  });
  return text;
}
