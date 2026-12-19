import express from "express";
import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";
import fs from "fs";
import { PDFParse } from "pdf-parse";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

import { QdrantVectorStore } from "@langchain/qdrant";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
const app = express();
app.use(express.json());

const PORT = 3000;

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
});

const embedding = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001",
  taskType: TaskType.RETRIEVAL_DOCUMENT,
  title: "Document title",
});

const vectorStore = await QdrantVectorStore.fromExistingCollection(embedding, {
  url: process.env.QDRANT_URL,
  collectionName: "lancg-testing",
});

const upload = async () => {
  const pdfPath = "./mypdf.pdf";
  const buffer = fs.readFileSync(pdfPath);
  const pdfResult = new PDFParse({ data: buffer });
  const result = await pdfResult.getText();
  const text = result.text;

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  const docs = await splitter.createDocuments([text]);

  await vectorStore.addDocuments(docs);
};

app.post("/rag", async (req, res) => {
  try {
    const { myque } = req.body;

    const docs = await vectorStore.similaritySearch(myque, 5);

    const context = docs.map((d) => d.pageContent).join("\n");

    const response = await llm.invoke([
      new SystemMessage(` you are a rag ai assistant you will give me the anwerr related which is int the context gven 
                
                CONTEXT: ${context}`),
      new HumanMessage(myque),
    ]);

    return res.status(200).json({
      message: "this is your result",
      ai: response.content,
    });
  } catch (err) {
    return res.status(400).json({
      message: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(` serveris running in the [poer] ${PORT}`);
});
