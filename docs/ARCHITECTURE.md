# Architecture and development direction

## Current application

The repository contains a React/TypeScript frontend and a Spring Boot/LangChain4j backend. The existing README describes Ollama for chat and embeddings, MySQL for business data and document chunks, and an external speech transcription endpoint. These integrations require separate runtime verification; the first automated development session only validates the frontend stream consumer.

```mermaid
flowchart LR
    U[User] --> F[React frontend]
    F -->|HTTP and SSE| B[Spring Boot API]
    B --> A[LangChain4j assistant and tools]
    A --> O[Ollama chat and embeddings]
    A --> D[(MySQL business data and document chunks)]
    B --> T[External speech transcription]
```

## Frontend stream boundary

`frontend/src/services/chatApi.ts` constructs the request URL and delegates consumption to `streamChat.ts`. The helper handles thinking, tool, token, complete, and stream-error events. Each event payload must contain string content. Completion uses the server's final answer when present, otherwise the accumulated tokens. Invalid payloads and network failures reject the request and close the EventSource. Events arriving after termination are ignored.

The regression suite uses a fake EventSource, so it needs neither a browser nor an LLM. It checks the client lifecycle, not browser transport behavior or server compatibility. Run from `frontend`:

```bash
npm ci
npm run test:stream
npm run build
```

The initial session ran strict TypeScript compilation of the helper and all 15 stream tests. A complete frontend build and backend integration tests were not run in that session.

## Planned production boundaries

Server-side authentication, principal-derived document roles, ingestion validation, document lifecycle controls, citations, retrieval evaluation, audit logging, and reproducible containers are prioritized in the roadmap. Client-selected demo roles must not be treated as production authorization. An enterprise deployment needs these controls verified before exposing protected documents.

## Decisions

- Evolve this existing application so improvements build on a coherent portfolio project.
- Keep each daily change small enough to understand, validate, and explain.
- Introduce infrastructure only when a roadmap item needs it.
- Use synthetic documents in public examples and evaluation datasets.
- Document actual measured results and known limitations.
