import express from "express"
import dotenv from "dotenv"

dotenv.config()
const app = express()

const PORT  =process.env.PORT || 5000



app.get("/" , (req , res)=>{

    res.send("this is runnig ")

})


app.listen(PORT , ()=>{
    console.log(`servver is running on the port ${PORT}`)
})