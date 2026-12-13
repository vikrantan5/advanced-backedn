import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/database.js";
import userModel from "./model/user.model.js";
import Redis from "ioredis";
import ratelimiter from "./middleware/ratelimit.js";
import sendEmail from "./config/sendEmail.js";
import emailQueue from "./queue.js";

dotenv.config();

const app = express();

export const redis = new Redis(process.env.REDIS_URL);

const PORT = process.env.PORT || 5000;
app.use(express.json());



const SERVER_NAME = process.env.SERVER_NAME
app.get("/", (req, res) => {
  res.send({message:`this is working properly chaha ${SERVER_NAME}`});
});

app.post("/create", async (req, res) => {
  const data = req.body;

  const { firstName, lastName, email, password } = data;

  const isExist = await userModel.findOne({ email });

  if (isExist) {
    return res.status(400).json({
      message: "user already7 exist with this email",
    });
  }

  const user = await userModel({
    firstName,
    lastName,
    email,
    password,
  });

  await user.save();


  await sendEmail()
  await redis.del("user:all");

  if (!user) {
    return res.status(400).json({
      message: "this is not creatibng a new user",
    });
  }

  res.status(200).json({
    message: "user created successfully",
    data: user,
  });
});
app.post("/create-bull", async (req, res) => {
  const data = req.body;

  const { firstName, lastName, email, password } = data;

  const isExist = await userModel.findOne({ email });

  if (isExist) {
    return res.status(400).json({
      message: "user already7 exist with this email",
    });
  }

  const user = await userModel({
    firstName,
    lastName,
    email,
    password,
  });

  await user.save();


 await emailQueue.add("send-email" , {email})

  await redis.del("user:all");

  if (!user) {
    return res.status(400).json({
      message: "this is not creatibng a new user",
    });
  }

  res.status(200).json({
    message: "user created successfully",
    data: user,
  });
});

app.get("/user",ratelimiter, async (req, res) => {
  try {
    const users = await userModel.find({});
    if (users.length == 0) {
      return res.status(400).json({
        message: "beta useer nhi h tere app me",
      });
    }

    return res.status(200).json({
      message: "there are some ser in your app",
      data: users,
    });
  } catch (err) {
    return res.status(400).json({
      message: "there is some error",
      data: err.message,
    });
  }
});

app.get("/redisuser", async (req, res) => {
  try {
    const cached = await redis.get("user:all");

    if (cached) {
      const mydata = JSON.parse(cached);
      return res.status(200).json({
        message: "data milgya beta",
        data: mydata,
      });
    }

    const users = await userModel.find({});
    if (users.length == 0) {
      return res.status(400).json({
        message: "beta useer nhi h tere app me",
      });
    }

    await redis.set("user:all", JSON.stringify(users));

    return res.status(200).json({
      message: "there are some ser in your app",
      data: users,
    });
  } catch (err) {
    return res.status(400).json({
      message: "there is some error",
      data: err.message,
    });
  }
});

app.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  await redis.set(`otp:${email}`, otp, "EX", 30);

  return res.json({
    message: "ytour otp send successfullt",
    data: otp,
  });
});

app.post("/verify-otp", async (req, res) => {
  const { email, userotp } = req.body;

  const otp = await redis.get(`otp:${email}`);

  if (otp != userotp) {
    return res.status(400).json({
      message: "wrong otp",
    });
  }

  await redis.del(`otp:${email}`)

  return res.status(200).json({
    message: "otp matched successfully",
  });
});

connectDB().then(() => {
  console.log("connected to DB");
  app.listen(PORT, () => {
    console.log(`the server is runnign on the prt ${PORT}`);
  });
});
