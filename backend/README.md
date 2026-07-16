# LangChain4j AI Backend

A Spring Boot backend that demonstrates how to build an enterprise-style AI assistant with LangChain4j, Ollama, MySQL, document RAG, streaming responses, voice input, and tool-calling over business data.

This project is designed as a practical AI backend rather than a simple chatbot. It connects a local LLM to real application services, retrieves answers from uploaded documents, calls database-backed tools, and exposes clean REST endpoints for chat, streaming chat, RAG ingestion, and voice-based interaction.

## Highlights

- **LangChain4j AI assistant** with system prompts, chat memory, and registered Java tools.
- **Ollama integration** for local chat models and embedding models.
- **Streaming chat** with Server-Sent Events, including thinking, tool usage, tokens, completion, and error events.
- **Document RAG pipeline** that uploads PDFs/text files, extracts content, splits it into chunks, creates embeddings, and stores them in MySQL.
- **Role-aware document search** so answers can be filtered by user role and document sensitivity.
- **Database tool calling** for orders and products, allowing the assistant to answer from live application data.
- **Voice chat endpoint** that sends uploaded audio to a transcription service and forwards the text to the AI assistant.
- **Spring Data JPA + MySQL** persistence for products, orders, and document chunks.

## Tech Stack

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

## Architecture Overview

```text
Client / Frontend
      |
      | REST / SSE / Multipart Upload
      v
Spring Boot Controllers
      |
      |-- ChatController          -> normal AI chat
      |-- ChatStreamController    -> streaming AI chat over SSE
      |-- RagController           -> document upload and ingestion
      |-- VoiceController         -> audio upload and AI response
      v
Services
      |
      |-- LangChain4j Assistant / StreamingAssistant
      |-- DocumentIngestionService
      |-- RagQuestionService
      |-- ProductService
      |-- OrderService
      |-- SpeechToTextService
      v
LangChain4j Tools + Models
      |
      |-- Ollama chat model
      |-- Ollama embedding model
      |-- Product tools
      |-- Order tools
      |-- Document search tools
      v
MySQL Database
```

## Main Features

### 1. AI Chat

The `/chat` endpoint sends a user message to the LangChain4j assistant. The assistant can answer normally or decide to call registered tools when the user asks about products, orders, documents, or supported business actions.

```http
GET /chat?message=Show me laptop products
```

### 2. Streaming AI Chat

The `/chat/stream` endpoint returns a live Server-Sent Events stream. It can emit partial thinking, tool execution updates, token chunks, final completion, and errors.

```http
GET /chat/stream?message=Track order ORD-101
```

Example event types:

- `thinking`
- `tool`
- `token`
- `complete`
- `stream-error`

### 3. RAG Document Upload

The `/rag/upload` endpoint accepts a PDF or text file, extracts the text, chunks the content, generates embeddings with Ollama, and stores the chunks in MySQL with metadata.

```http
POST /rag/upload
Content-Type: multipart/form-data
```

Form fields:

| Field | Description |
| --- | --- |
| `file` | PDF or text document |
| `department` | Department that owns the document |
| `author` | Document author |
| `versionNo` | Version number |
| `effectiveDate` | Date in `yyyy-MM-dd` format |
| `sensitivity` | Example: `PUBLIC`, `CONFIDENTIAL` |
| `allowedRoles` | Comma-separated roles such as `EMPLOYEE,HR,CEO` |

### 4. Role-Aware Document Search

Uploaded document chunks are searched with cosine similarity. The system only retrieves active chunks allowed for the provided user role, or public documents.

This makes the assistant suitable for use cases like:

- HR policy assistant
- Finance document assistant
- Internal knowledge base
- Secure enterprise search
- Department-specific AI assistant

### 5. Product and Order Tools

The assistant can call Java methods as tools through LangChain4j.

Available tool-style capabilities include:

- Search products by name or category.
- Get order status, tracking number, and customer details.
- Preview customer name changes before updating data.
- Update customer name only after confirmation.
- Search uploaded company documents by role.

### 6. Voice Chat

The `/voice/audio` endpoint accepts an audio file, sends it to a transcription service, and then passes the transcribed text to the AI assistant.

```http
POST /voice/audio
Content-Type: multipart/form-data
```

Form field:

| Field | Description |
| --- | --- |
| `file` | Audio file to transcribe |

The transcription service is expected to run at:

```text
http://localhost:8000/transcribe
```

## Project Structure

```text
src/main/java/com/rajan/LangChain4j
├── config
│   ├── AiServiceConfig.java
│   ├── EmbeddingConfig.java
│   ├── LangChainConfig.java
│   └── RagRetrieverConfig.java
├── controller
│   ├── ChatController.java
│   ├── ChatStreamController.java
│   ├── RagController.java
│   └── VoiceController.java
├── dto
├── entity
├── repository
├── service
└── tools
```

## Prerequisites

Make sure the following are installed and running:

- Java 21+
- Maven 3.9+
- MySQL
- Ollama
- Required Ollama models:

```bash
ollama pull qwen3.5:latest
ollama pull nomic-embed-text
```

## Database Setup

Create a MySQL database:

```sql
CREATE DATABASE rag_db;
```

Default application settings use:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/rag_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=root123
```

Update these values in `src/main/resources/application.properties` if your local MySQL credentials are different.

## Ollama Setup

The app reads Ollama settings from `application.properties`:

```properties
ollama.base-url=http://192.168.2.94:11434
ollama.model-name=qwen3.5:latest
ollama.embedding-model-name=nomic-embed-text
ollama.temperature=0.0
```

If Ollama is running on your own machine, you will usually set:

```properties
ollama.base-url=http://localhost:11434
```

## Run Locally

From the backend project directory:

```bash
./mvnw spring-boot:run
```

On Windows:

```bash
mvnw.cmd spring-boot:run
```

The application starts on:

```text
http://localhost:8943
```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/chat?message=...` | Normal AI chat response |
| `GET` | `/chat/stream?message=...` | Streaming AI chat with SSE |
| `POST` | `/rag/upload` | Upload and ingest PDF/text documents |
| `POST` | `/voice/audio` | Upload audio, transcribe it, and chat with AI |

## Example Requests

### Chat

```bash
curl "http://localhost:8943/chat?message=Show me available laptops"
```

### Streaming Chat

```bash
curl -N "http://localhost:8943/chat/stream?message=Track order ORD-101"
```

### Upload a Document for RAG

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

## Security Notes

- Do not commit real API keys or production credentials.
- Use environment variables or a secret manager for production deployments.
- Review database update tools carefully before exposing them publicly.
- Add authentication and authorization before using this in a real enterprise environment.

## Why This Project Stands Out

This backend shows how to combine modern AI application patterns with a real Spring Boot system:

- Local LLM inference with Ollama.
- Retrieval-Augmented Generation over uploaded enterprise documents.
- Role-based access filtering for sensitive knowledge.
- Tool-calling into business services and database repositories.
- Streaming responses for a better user experience.
- Voice-to-AI workflow through an external transcription service.

It is a strong foundation for building internal AI assistants, customer-support automation, document intelligence systems, and business workflow copilots.
