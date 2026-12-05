# AI work

The site for three AI projects: https://ghon4.github.io/ai-projects/

- `work/on-device-summary/` — a Flutter app that summarizes a note on the phone when the phone can run the model, and says so instead of sending it when it cannot.
- `work/document-chat-rag/` — a FastAPI and pgvector service that answers only from a set of documents, cites the chunks it used, and refuses when they do not cover the question.
- `work/bounded-agent/` — a LangGraph agent that drafts one GitHub issue in one repository and does nothing until a person approves it.

Static HTML and CSS, no build step. The demos and the architecture diagrams sit next to the page that uses them.

The two code repos are [Ghon4/on-device-summary](https://github.com/Ghon4/on-device-summary) and [Ghon4/document-chat-rag](https://github.com/Ghon4/document-chat-rag), which holds both the document chat and the agent.
