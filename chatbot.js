//  Stage 2: Using the chatbot
// 1. Setup LLM
// 2. Add retrieval step
// 3. Pass input + relevant information to LLM
// 4. Congratulations

import readline from 'node:readline/promises';
import Groq from "groq-sdk";
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
import { PineconeStore } from '@langchain/pinecone';

// Initialize the Groq client
const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
const MODEL = "openai/gpt-oss-120b";

export async function getGroqChatCompletion() {

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    while (true) {
        const question = await rl.question('You: ');
        if (question === '/exit') {
            break;
        }

        // retrieval
        const vectorStore = await getPineconeVectorStore();
        // console.log(vectorStore)
        const relevantChunks = await vectorStore.similaritySearch(question, 3);
        const context = relevantChunks.map((chunk) => chunk.pageContent).join('\n\n');

        const userQuery = `Question: ${question}
        Relevant context: ${context}
        Answer:`;

        const completion = await client.chat.completions.create({
            messages: [
                {
                    role: 'system',
                    content: `You are an assistant for question-answering tasks. Use the following relevant pieces of retrieved context to answer the question. If you don't know the answer, say I don't know`,
                },
                {
                    role: 'user',
                    content: userQuery,
                },
            ],
            model: MODEL,
            temperature: 0.5,
        });

        console.log(`Assistant: ${completion.choices[0].message.content}`);
    }

    rl.close();

}


async function getPineconeVectorStore(){

    const embeddings = new GoogleGenerativeAIEmbeddings({
        apiKey: process.env.GEMINI_API_KEY,
        model: "gemini-embedding-001",
    });

    const pinecone = new PineconeClient({
        apiKey: process.env.PINECONE_API_KEY,
    });
    const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX);

    const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
        pineconeIndex,
        maxConcurrency: 5,
    });
    return vectorStore;
}

