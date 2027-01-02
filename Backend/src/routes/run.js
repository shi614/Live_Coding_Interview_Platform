const express = require("express");
const userAuth = require("../middlewares/auth");
const Problem = require("../models/problem");
const judge = require("../utils/judge");

const router = express.Router();

router.post("/", userAuth, async (req, res) => {
  try {
    // 1. Data lo
    const { slug, code } = req.body;

    // 2. Check karo
    if (typeof slug !== "string" || typeof code !== "string" || !code.trim()) {
      return res.status(400).json({ message: "Slug and code are required" });
    }

    // 3. Problem dhundo
    const problem = await Problem.findOne({ slug }).lean();
    if (!problem) return res.status(404).json({ message: "Problem not found" });

    // 4. Visible tests chuno, chalao, jawab bhejo
    const tests = problem.testCases.filter((t) => !t.isHidden);
    res.json(await judge(code, problem.functionName, tests));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Code could not run" });
  }
});

module.exports = router;