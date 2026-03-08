# Private Chatbot

A RAG (Retrieval-Augmented Generation) chatbot that lets you ask natural language questions about your private PDF documents. It indexes your documents into a Pinecone vector store using Google Gemini embeddings, then answers questions using the Groq LLM all grounded in your own data.

## How It Works

1. **Indexing** — Your PDF is loaded, split into chunks, converted to vector embeddings (Gemini), and stored in Pinecone.
2. **Chatting** — At query time, the most relevant chunks are retrieved from Pinecone and passed as context to the Groq LLM to generate an accurate answer.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.sample` to `.env` and fill in your API keys:

   ```bash
   cp .env.sample .env
   ```

   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   PINECONE_API_KEY="your_pinecone_api_key_here"
   PINECONE_INDEX="your_pinecone_index_name_here"
   GROQ_API_KEY="your_groq_api_key_here"
   ```

## Usage

### Step 1 — Index your document

In `server.js`, uncomment the indexing lines and provide your PDF file path:

```js
import { prepareDocumentIndex } from "./prepareDocumentIndex.js";

const filePath = 'your-document.pdf';
prepareDocumentIndex(filePath);
```

Run it once to populate Pinecone:

```bash
npm run start
```

### Step 2 — Chat with your document

Re-comment the indexing lines in `server.js` so only the chatbot runs:

```js
import { getGroqChatCompletion } from "./chatbot.js";

getGroqChatCompletion();
```

Then start the chatbot:

```bash
npm run start
```

Type your questions at the prompt. Enter `/exit` to quit.

## Scripts

| Command       | Description                        |
|---------------|------------------------------------|
| `npm run start` | Run with Node.js                 |


There is a conflict with the pdf-parser library since langchain hasnt updated to support the latest version of pdf-parser. 
To get around this first download the latest version of pdf-parser for pdf parsing we are doing in prepareDocumentIndex.js
If any issues arise with conflicts then remove pdf-parser using `npm remove pdf-parse` then install everything else and then finally install pdf-parser latest and this version `npm install pdf-parse@^1