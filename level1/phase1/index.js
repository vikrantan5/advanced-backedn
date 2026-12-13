import express from "express"
import dotenv from "dotenv"

dotenv.config()
const PORT = process.env.PORT ||3000
const app = express()

app.get("/" , (req, res)=>{
    res.send("this is runnoing")
})


app.listen(PORT , ()=>{
    console.log(`server is runniing on the pirt ${PORT}`)
})