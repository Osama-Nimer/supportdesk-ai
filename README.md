# SupportDesk AI

AI helpers for a customer support desk. A new ticket is translated to English, sorted into a queue, summarized for the ticket list, and given a draft reply for an agent to check.

| Step | File | Library | Model |
|---|---|---|---|
| Translate | `src/tickets/translate.ts` | LangChain (`@langchain/openai`) | `gpt-5.1-2025-11-13` |
| Triage | `src/tickets/triage.ts` | Vercel AI SDK (`@ai-sdk/openai`) | `gpt-6.2-sol` |
| Summarize | `src/tickets/summarize.ts` | LangChain (`@langchain/anthropic`) | `claude-3-7-sonnet-20250219` |
| Draft reply | `src/tickets/draft-reply.ts` | Vercel AI SDK (`@ai-sdk/openai`) | `gpt-5.1` |

```
npm install
npm run typecheck
```

## About this repository

This is a demo app for [FixAPI](https://fixapi.ai). Three of the four steps call models that their providers have retired or are retiring, on purpose, so FixAPI has real changes to find. Triage uses a current model, so it should get no alert.
