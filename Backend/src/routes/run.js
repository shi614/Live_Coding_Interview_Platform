const express = require("express");
const userAuth = require("../middlewares/auth");
const runCode = require("../utils/runCode");

const router = express.Router();

router.post("/", userAuth, async (req, res) => {
  try {
    const { code } = req.body;
    if (typeof code !== "string" || !code.trim()) {
      return res.status(400).json({ message: "Code is required" });
    }
    res.json(await runCode(code));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Code could not run" });
  }
});

module.exports = router;