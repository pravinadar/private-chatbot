// Stage 1: Indexing
// 1. Load the document - pdf, text
// 2. Chunk the document
// 3. Generate vector embeddings
// 4. Store the vector embeddings - Vector database

import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { PineconeStore } from "@langchain/pinecone";
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";

export async function prepareDocumentIndex(filePath) {

    // Step 1: Load the document
    const loader = new PDFLoader(filePath, { splitPages: false });
    const docs = await loader.load();
    console.log(`Loaded ${docs.length} document(s)`);

    // Step 2: Chunk the document
    const textSplitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
    });
    const allSplits = await textSplitter.splitDocuments(docs);
    console.log(`Split into ${allSplits.length} chunks`);

    // Step 3: Generate vector embeddings
    const embeddings = new GoogleGenerativeAIEmbeddings({
        apiKey: process.env.GEMINI_API_KEY,
        model: "gemini-embedding-001",
    });

    // Step 4: Store the vector embeddings in Pinecone
    const pinecone = new PineconeClient({
        apiKey: process.env.PINECONE_API_KEY,
    });
    const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX);

    const vectorStore = await PineconeStore.fromDocuments(allSplits, embeddings, {
        pineconeIndex,
        maxConcurrency: 5,
    });

    console.log("Document index prepared successfully.");
    // console.log(vectorStore)
    // return vectorStore;
}

