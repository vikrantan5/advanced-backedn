import express from "express"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
app.get("/head" , (req , res)=>{
    res.status(200).json({
        message:"this healh is good"
    })
})
app.get("/" , (req , res)=>{
    res.status(200).json({
        message:"this  is good"
    })
})


app.listen(PORT , ()=>{
    console.log(`the server is running on the port ${PORT}`)
})