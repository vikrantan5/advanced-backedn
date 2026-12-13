import express from "express";
import dotenv from "dotenv";



dotenv.config();

const app = express();



const PORT = process.env.PORT || 5000;
app.use(express.json());

app.get("/", (req, res) => {
  res.send("this is working properly product ");
});



  app.listen(PORT, () => {
    console.log(`the server is runnign on the prt ${PORT}`);
  });

