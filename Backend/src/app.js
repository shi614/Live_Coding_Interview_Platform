const { MongoClient }=require("mongodb");
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = process.env.PORT || 3000;
const User = require("./models/user");
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/problems", require("./routes/problem"));  
app.use("/api/run", require("./routes/run"));
const startServer = async () => {
  try {
    await connectDB();
    await User.init();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

startServer();