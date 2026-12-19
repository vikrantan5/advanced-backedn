import express from "express";
import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
dotenv.config();
import { GoogleGenAI } from "@google/genai";
import { TavilySearch } from "@langchain/tavily";

import { ChatGroq } from "@langchain/groq"
import { Annotation, MemorySaver, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
const app = express();
const PORT = process.env.PORT || 5000;
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


app.post("/chat", async (req, res) => {
  const { myque } = req.body;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: [
      {
        role: "user",
        parts: [{ text: myque }],
      },
    ],
    config: {
      systemInstruction: "You are an assistant and your name is Nisu",
    },
  });

  res.status(200).json({
    message: "this is you response",
    data: response.text,
  });
});
// =============================================
const llm = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash",
  temperature: 0,
  maxRetries: 2,
});



app.post("/llmchat" ,async(req , res)=>{
    const {myque} = req.body


    const aiMsg = await llm.invoke([
        [
            "system","you are a help ful assistant in coding and tumhe Vikrant ne banaya hai koi puche tumse ki kisne banaya hai tumhe vikrant hi naam lena hai only if someone want to do any other task rather than coding thn tumko hindi gaali deni hai gandi waali  jisse wo fir se na puche waise question"
        ],
        [
            "human",myque
        ]
    ])

    res.status(200).json({
        message:"ye rha",
        data:aiMsg.content
    })
})



const llmgroq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    temperature: 0,  
    maxRetries: 2,

})
app.post("/groqchat" , async(req ,res)=>{
    const {myque} =req.body

    const result =await llmgroq.invoke([
        [
            "system","you are a coding assistant and your name is jarvis"
        ],
        [
            "human",myque
        ]
    ])

    res.status(200).json({
        message:"ye rah",
        data:result.content
    })


})










































const tool = new TavilySearch({
  maxResults: 5,
  topic: "general",

});


const myMemory = new MemorySaver()


const tools =[
tool

]

const toolNode = new ToolNode(tools)

const groqAgentLLM = new ChatGroq({
    model:"openai/gpt-oss-120b",
    temperature:0.7
}).bindTools(tools)


// cutom state
// const State = Annotation.Root({
//     prompt:Annotation,
//     aiMsg:Annotation
// })



const callLLM =async(state)=>{

    console.log("state :" ,state)
    const result = await groqAgentLLM.invoke([

        ["system" , "i am an  asssitent if you dont know the answer call relevant tools"],
        ...state.messages
    ])


    return {messages:[result]}
}


const shouldContinue = async (state)=>{

    const lastMessage =state.messages[state.messages.length-1]

    if(lastMessage.tool_calls.length >0){
        return "tools"
    }else {
        return  "__end__"
    }
}

const graph = new StateGraph(MessagesAnnotation) //builtin state
.addNode("agent" , callLLM)
.addNode("tools" , toolNode)
.addEdge("__start__" , "agent")

.addEdge("tools" , "agent")
.addConditionalEdges("agent" ,shouldContinue )
.compile({checkpointer:myMemory})


app.post("/groqgraph" , async(req , res)=>{
    try{

        const {myque} = req.body

        const response = await graph.invoke({messages:[
            {
                role:"user",
                content:myque
            }
        ]}
        ,{
            configurable:{thread_id:"vikrant"}
        }
    )


        console.log(response.messages)
        return res.status(200).json({
            message:"your result",
            "ai":response.messages[response.messages.length -1].content
        })
    }
    catch(err){
        return res.status(400).json({
            message:"this is notorking now",
            data:err.message
        })
    }
})



app.listen(PORT, () => {
  console.log(`servcer is running on the port ${PORT}`);
});
















