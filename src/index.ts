import { draftReply } from "./tickets/draft-reply.js";
import { summarize } from "./tickets/summarize.js";
import { toEnglish } from "./tickets/translate.js";
import { triage } from "./tickets/triage.js";
import type { HandledTicket, Ticket } from "./tickets/types.js";

/** Runs a new ticket through the desk: translate, sort, summarize, draft a reply. */
export async function handleTicket(ticket: Ticket): Promise<HandledTicket> {
  const body = ticket.language === "en" ? ticket.body : await toEnglish(ticket.body);
  const english = { ...ticket, body };
  const [label, summary] = await Promise.all([triage(english), summarize(`${english.subject}\n\n${english.body}`)]);
  return { ticket, label, summary, draftReply: await draftReply(summary, label) };
}
