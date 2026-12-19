import express from "express";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq"
dotenv.config();
import { GoogleGenAI } from "@google/genai";
const app = express();

const PORT = process.env.PORT || 6000;
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/geminichat", async (req, res) => {
  const { myque } = req.body;

  try {
    const result = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: myque,
      config: {
        systemInstruction: "your name is Chacha",
      },
    });

    res.status(200).json({
      message: "this is your result",
      data: result.text,
    });
  } catch (err) {
    return res.status(400).json({
      message: "this is not wqorking",
      data: err.message,
    });
  }
});

app.post("/groqchat", async (req, res) => {
  const { myque } = req.body;
  try {
    const result = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "you are jarvis you are created by vikrant singh",
        },
        {
          role: "user",
          content: myque,
        },
      ],
      model: "openai/gpt-oss-120b",
    });

    console.log(result.choices[0].message.content);
    return res.status(200).json({
      message: "this is your result",
      data: result.choices[0].message.content,
    });
  } catch (err) {
    return res.status(400).json({
      message: "there is some error ",
      data: err.message,
    });
  }
});

const geminilang = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash",
  temperature: 0,
  maxRetries: 2,
});

app.post("/geminilang" , async(req , res)=>{
    const {myque} = req.body
    try{

        const result = await geminilang.invoke([
            [
                "system","you are a oding helping addidtant"
            ],
            [
                "human",myque
            ]
        ])

        return res.status(200).json({
            message:"this is your data",
            data:result.text
        })
    }
    catch(err){
        return res.status(400).json({
            message:"there is some error",
            data:err.message
        })
    }
})
const groqlang = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxRetries: 2,
});

app.post("/groqlang" , async(req , res)=>{
    const {myque} = req.body
    try{

        const result = await groqlang.invoke([
            [
                "system","you are a oding helping addidtant built my vikrant and your name is prerna "
            ],
            [
                "human",myque
            ]
        ])

        return res.status(200).json({
            message:"this is your data",
            data:result.text
        })
    }
    catch(err){
        return res.status(400).json({
            message:"there is some error",
            data:err.message
        })
    }
})


app.listen(PORT, () => {
  console.log(`the server is running  on the port ${PORT}`);
});
