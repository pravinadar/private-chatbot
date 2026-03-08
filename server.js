import { getGroqChatCompletion } from "./chatbot.js";
import { prepareDocumentIndex } from "./prepareDocumentIndex.js"

// use this to upsert documents into Pinecone and prepare the index.
// only needs to be run once per document (or whenever you want to update the index with new documents) 
// const filePath = 'OneWork-Internal-Knowledge-Base.pdf'
// prepareDocumentIndex(filePath)

getGroqChatCompletion();
