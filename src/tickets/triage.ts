import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

import type { Ticket, TriageLabel } from "./types.js";

const LABELS: TriageLabel[] = ["billing", "bug", "how-to", "account", "other"];

/** Sorts a ticket into one queue, so it reaches the right team. */
export async function triage(ticket: Ticket): Promise<TriageLabel> {
  const { text } = await generateText({
    model: openai("gpt-6.2-sol"),
    system: `Answer with exactly one word: ${LABELS.join(", ")}.`,
    prompt: `${ticket.subject}\n\n${ticket.body}`,
  });
  const label = text.trim().toLowerCase() as TriageLabel;
  return LABELS.includes(label) ? label : "other";
}
