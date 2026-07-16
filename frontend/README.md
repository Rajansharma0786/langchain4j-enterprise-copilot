# Altruist AI Enterprise Assistant Frontend

Production-ready React frontend for the Altruist LangChain4j AI Enterprise Assistant.

## Stack

- React 18, Vite, TypeScript
- Tailwind CSS with shadcn/ui-style primitives
- React Router
- Axios
- TanStack Query
- React Hook Form and Zod
- Lucide React
- Storybook React Vite

## Backend

Default development API URL:

```bash
/api
```

Vite proxies `/api` to the Spring Boot backend at `http://localhost:8943` to avoid browser CORS issues during local development. You can change the API base URL in `Settings` or by editing local storage key `altruist-backend-url`.

## Setup

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

## Storybook

```bash
npm run storybook
```

Stories are included for Button, Card, ChatMessage, ChatInput, DocumentUploadForm, RoleBadge, and VoiceRecorder.

## API Workflows

- Chat: `GET /chat?message={message}`
- Streaming chat: `GET /chat/stream?message={message}` using Server-Sent Events with `thinking`, `tool`, `token`, `complete`, and `stream-error` event names
- Voice text fallback: `GET /chat?message={message}` because this backend currently exposes only `/voice/audio` under the voice controller
- Voice audio upload: `POST /voice/audio`
- RAG document upload: `POST /rag/upload`

Role selection is stored in local storage for development only. Production authentication and authorization should come from JWT/Spring Security.
