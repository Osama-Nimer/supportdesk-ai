export type Ticket = {
  id: string;
  subject: string;
  body: string;
  /** The customer's language, as an ISO 639-1 code. */
  language: string;
};

export type TriageLabel = "billing" | "bug" | "how-to" | "account" | "other";

export type HandledTicket = {
  ticket: Ticket;
  label: TriageLabel;
  summary: string;
  draftReply: string;
};
