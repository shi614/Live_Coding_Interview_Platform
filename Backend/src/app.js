const { MongoClient }=require("mongodb");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const bcrypt = require("bcryptjs");
const User=require("./models/user");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/api/auth/signup", async (req,res)=>{
    try {
        const {name,email,password}=req.body;
        if(!name|| !email || !password){
            return res.status(400).json({message:"All Fields are required"});
        }
        if(password.length<8){
            return res.status(400).json({message:"Password must be at least 8 characters long"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user = await User.create({name,email,password:hashedPassword});
        res.status(201).json({id:user._id,name:user.name,email:user.email});
    } catch (error) {
        if(error.code===11000){
            return res.status(400).json({message:"Email already exists"});
        }
        res.status(500).json({message:"Something went wrong"});
    }
})

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

startServer();