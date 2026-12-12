import { ChatAnthropic } from "@langchain/anthropic";

const model = new ChatAnthropic({ model: "claude-sonnet-5-5" });

/** One sentence for the ticket list: what the customer wants. */
export async function summarize(text: string): Promise<string> {
  const reply = await model.invoke(`Summarize this support ticket in one sentence:\n\n${text}`);
  return String(reply.content);
}
