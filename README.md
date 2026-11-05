# LangChain4j Enterprise Copilot

## Active development

This application is being developed through a documented, AI-assisted daily workflow.

- [90-session roadmap](docs/ROADMAP.md)
- [Architecture and validation scope](docs/ARCHITECTURE.md)
- [Daily workflow and automation disclosure](docs/DEVELOPMENT.md)
- [Progress and test results](docs/PROGRESS.md)

Run the isolated frontend streaming regression suite with `cd frontend && npm ci && npm run test:stream`.

An end-to-end enterprise AI assistant built with a React frontend and a Spring Boot + LangChain4j backend. The application combines local LLM chat, document-based RAG, role-aware knowledge access, streaming responses, voice input, and database tool-calling into one practical AI copilot system.

This project is designed to demonstrate how a real business AI assistant can work across documents, orders, products, roles, and voice-based workflows while keeping the frontend and backend cleanly separated.

## GitHub Repository Description

Use this short description in the GitHub repo About section:

```text
Full-stack enterprise AI copilot with React, Spring Boot, LangChain4j, Ollama, MySQL, RAG, streaming chat, voice input, and role-aware document intelligence.
```

## Why This Project Stands Out

- Full-stack AI assistant with separate frontend and backend applications.
- LangChain4j-powered backend with chat memory and Java tool-calling.
- Ollama integration for local chat and embedding models.
- RAG pipeline for PDF/text document upload, chunking, embeddings, and retrieval.
- Role-aware document access for secure enterprise knowledge search.
- Real-time streaming chat using Server-Sent Events.
- Voice workflow with audio upload, transcription service integration, and AI response.
- MySQL-backed business tools for product search and order tracking.
- React dashboard with chat, document upload, voice assistant, settings, and access-control demo screens.
- Storybook setup for reusable UI components.

## Tech Stack

### Frontend

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Axios
- React Hook Form
- Zod
- Lucide React
- Storybook

### Backend

- Java 21
- Spring Boot 4.1.0
- Spring Web MVC
- Spring Data JPA
- MySQL
- LangChain4j 1.16.3
- Ollama
- Apache PDFBox
- Lombok
- Maven

## Project Structure

```text
LangChain4j
├── frontend
│   ├── src
│   │   ├── app
│   │   ├── components
│   │   ├── hooks
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   └── types
│   ├── package.json
│   └── vite.config.ts
│
└── backend
    ├── src/main/java/com/rajan/LangChain4j
    │   ├── config
    │   ├── controller
    │   ├── dto
    │   ├── entity
    │   ├── repository
    │   ├── service
    │   └── tools
    ├── pom.xml
    └── README.md
```

## Application Overview

```text
User
  |
  v
React Frontend
  |-- Dashboard
  |-- Chat
  |-- Voice Assistant
  |-- Document Upload
  |-- Access Control Demo
  |-- Settings
  |
  v
Spring Boot Backend
  |-- /chat
  |-- /chat/stream
  |-- /rag/upload
  |-- /voice/audio
  |
  v
LangChain4j AI Layer
  |-- Ollama chat model
  |-- Ollama embedding model
  |-- AI services
  |-- Tool calling
  |-- RAG retrieval
  |
  v
MySQL Database
  |-- Products
  |-- Orders
  |-- Document chunks and embeddings
```

## Frontend Features

### Dashboard

The dashboard gives users quick access to common AI workflows such as asking policy questions, checking product prices, tracking orders, and uploading documents.

### Chat Interface

The chat screen connects to the backend AI assistant and supports role-aware prompts. It can ask normal AI questions or trigger backend tools for product, order, and document-related answers.

### Streaming Chat

The frontend supports Server-Sent Events from the backend, allowing the UI to receive live model tokens, tool events, thinking events, completion events, and stream errors.

### Document Upload

The document upload flow sends PDF/text files and metadata to the backend RAG pipeline. It includes fields such as department, author, version number, effective date, sensitivity, and allowed roles.

### Voice Assistant

The voice page supports audio upload and a text fallback. Audio is sent to the backend `/voice/audio` endpoint, which connects to a transcription service and then asks the AI assistant.

### Access Control Demo

The access-control page demonstrates how different roles can receive different answers when asking restricted business questions. It is useful for showing secure enterprise AI behavior to clients.

### Settings

The settings page allows local development configuration for:

- Backend base URL
- Selected test role
- Voice response toggle
- Debug logs toggle
- Theme preference

## Backend Features

### AI Assistant

The backend uses LangChain4j AI Services to create an assistant with chat memory and registered Java tools. The assistant can answer general questions and call tools when business data is needed.

### Ollama Model Integration

The backend connects to Ollama for:

- Chat model responses
- Streaming chat responses
- Embedding generation for RAG documents

### RAG Document Pipeline

The backend can ingest PDF and text documents by:

1. Extracting document text.
2. Splitting text into chunks.
3. Creating embeddings for each chunk.
4. Saving chunks, metadata, and embeddings into MySQL.
5. Searching only authorized active document chunks during question answering.

### Role-Aware Retrieval

Document search is filtered by role and sensitivity. Public documents can be accessed more broadly, while restricted documents are only returned for allowed roles.

### Tool Calling

LangChain4j tools expose Java methods to the AI assistant, including:

- Product search
- Order lookup
- Customer name update preview
- Confirmed customer name update
- Secure company document search

### Streaming Responses

The `/chat/stream` endpoint streams AI responses through Server-Sent Events. The frontend can display partial response tokens and tool progress in real time.

### Voice Processing

The `/voice/audio` endpoint accepts an audio file, sends it to a transcription service at `http://localhost:8000/transcribe`, and asks the assistant using the transcribed text.

## Prerequisites

Install and configure:

- Java 21+
- Maven 3.9+
- Node.js 20+
- npm
- MySQL
- Ollama

Pull the required Ollama models:

```bash
ollama pull qwen3.5:latest
ollama pull nomic-embed-text
```

## Backend Setup

Go to the backend folder:

```bash
cd backend
```

Create the MySQL database:

```sql
CREATE DATABASE rag_db;
```

Check backend configuration in:

```text
backend/src/main/resources/application.properties
```

Default backend values:

```properties
server.port=8943
spring.datasource.url=jdbc:mysql://localhost:3306/rag_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root123
ollama.base-url=http://localhost:11434
ollama.model-name=qwen3.5:latest
ollama.embedding-model-name=nomic-embed-text
```

Run the backend:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8943
```

## Frontend Setup

Go to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The app will run on the Vite URL shown in the terminal.

During development, the frontend uses `/api` and Vite proxies requests to the Spring Boot backend at `http://localhost:8943`.

## Storybook

The frontend includes Storybook for UI component previews.

```bash
cd frontend
npm run storybook
```

Included stories cover components such as buttons, cards, chat messages, chat input, document upload form, role badge, and voice recorder.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/chat?message=...` | Ask the AI assistant |
| `GET` | `/chat/stream?message=...` | Stream AI response with SSE |
| `POST` | `/rag/upload` | Upload and ingest PDF/text documents |
| `POST` | `/voice/audio` | Upload audio and receive an AI response |

## Example API Requests

### Chat

```bash
curl "http://localhost:8943/chat?message=Show me available laptops"
```

### Streaming Chat

```bash
curl -N "http://localhost:8943/chat/stream?message=Track order ORD-101"
```

### Upload Document

```bash
curl -X POST "http://localhost:8943/rag/upload" \
  -F "file=@company-policy.pdf" \
  -F "department=HR" \
  -F "author=Admin" \
  -F "versionNo=1" \
  -F "effectiveDate=2026-01-01" \
  -F "sensitivity=CONFIDENTIAL" \
  -F "allowedRoles=HR,CEO"
```

### Voice Chat

```bash
curl -X POST "http://localhost:8943/voice/audio" \
  -F "file=@question.wav"
```

## Suggested GitHub Repo Name

Recommended:

```text
langchain4j-enterprise-copilot
```

Other good options:

```text
enterprise-ai-copilot-platform
springboot-langchain4j-rag-assistant
fullstack-ai-document-assistant
secure-rag-enterprise-assistant
react-spring-ai-copilot
```

## Portfolio Description

Use this on your website or LinkedIn:

```text
Built a full-stack enterprise AI copilot using React, Spring Boot, LangChain4j, Ollama, and MySQL. The platform supports real-time chat, streaming AI responses, document upload with RAG, role-aware knowledge retrieval, voice input, and AI tool-calling over business data such as products and orders.
```

## Resume Description

```text
Developed a full-stack enterprise AI assistant with React, Spring Boot, LangChain4j, Ollama, MySQL, RAG document search, SSE streaming, voice input, and database-backed AI tool-calling.
```

## Security Notes Before Publishing

Before pushing this project to a public GitHub repository:

- Remove real API keys, tokens, and passwords.
- Do not commit production database credentials.
- Replace local IP addresses with example values where possible.
- Add authentication and authorization before production use.
- Keep role selection in the frontend only for demo/development unless backed by server-side security.

## Future Improvements

- Add JWT authentication with Spring Security.
- Add a production vector database such as pgvector, Qdrant, Milvus, or Pinecone.
- Add Docker Compose for frontend, backend, MySQL, and Ollama.
- Add admin screens for document versions and role management.
- Add audit logs for tool execution and document access.
- Add automated tests for frontend workflows and backend services.

## Final Summary

LangChain4j Enterprise Copilot is a strong full-stack AI project that demonstrates how to build a modern enterprise assistant with real application architecture, not just a chatbot demo. It combines a polished React frontend with a Spring Boot AI backend, local LLMs, RAG, role-based access, voice workflows, streaming responses, and database-connected tools.
