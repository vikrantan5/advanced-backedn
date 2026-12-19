import express from "express";
import dotenv from "dotenv";
dotenv.config()

import { ChatGroq } from "@langchain/groq";
import { PDFParse } from "pdf-parse";
import fs from "fs";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
import { QdrantVectorStore } from "@langchain/qdrant";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
});
const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001", // 3072 dimensions by default
  taskType: TaskType.RETRIEVAL_DOCUMENT,
  title: "Document title",
});

const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
  url: process.env.QDRANT_URL,
  collectionName: "langtasting",
});

const upload = async () => {
  const pdfPath = "./mypdf.pdf";
  const buffer = fs.readFileSync(pdfPath);
  const pdfData = new PDFParse({ data: buffer });
  const pdfResult = pdfData.getText();
  const text = (await pdfResult).text;

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });

  const docs = await splitter.createDocuments([text]);

  await vectorStore.addDocuments(docs);
};

// upload();

app.get("/rag", async (req, res) => {
  try {
    const { myquestion } = req.body;

    const docs = await vectorStore.similaritySearch(myquestion, 5);

    const context = docs
      .map((d) => {
       return d.pageContent;
      })
      .join("\n");

    const response = await llm.invoke([
      new SystemMessage(` you are a rag assistant answer only from context so not use outside knowledge
                
                constext ${context}`),
      new HumanMessage(myquestion),
    ]);

    return res.status(200).json({
      message: "this is your result",
      ai: response.content,
    });
  } catch (err) {
    return res.status(400).json({
      message: "there is some error i the rag system",
      data: err.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`server is tunning on the port ${PORT}`);
});
