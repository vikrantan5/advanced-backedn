import express from "express";
import dotenv from "dotenv";
import { ChatGroq } from "@langchain/groq";
import fs from "fs";
import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
dotenv.config();
import { QdrantVectorStore } from "@langchain/qdrant";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const llm = new ChatGroq({
  model: "openai/gpt-oss-20b",
  temperature: 0.7,
});

const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001", // 3072 dimensions by default
  taskType: TaskType.RETRIEVAL_DOCUMENT,
  title: "Document title",
});

const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
  url: process.env.QDRANT_URL,
  collectionName: "langchainjs-testing",
});

const upload = async () => {
  const pdfPath = "./mypdf.pdf";
  const buffer = fs.readFileSync(pdfPath);
  const pdfResult = new PDFParse({ data: buffer });
  const result = await pdfResult.getText();
  console.log(result.text);
  const text = result.text;

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  const docs = await splitter.createDocuments([text]);

  console.log(docs);

  await vectorStore.addDocuments(docs);
};

// upload()

app.post("/rag", async (req, res) => {
  try {
    const { myque } = req.body;

    const docs = await vectorStore.similaritySearch(myque, 5);

    console.log(docs);

    const context = docs.map((d) => d.pageContent).join("/n");

    const response = await llm.invoke([
      new SystemMessage(` you are a rag Ai assisteant 
            Strict rules:
            -Answer only from context
            do not use routside knowledge
            if answer not found say i dont know
            
            Context: ${context}`),

      new HumanMessage(myque),
    ]);

    return res.status(200).json({
      message: "this is you result",
      ai: response.content,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Kuch gadbad ho gayi" });
  }
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
