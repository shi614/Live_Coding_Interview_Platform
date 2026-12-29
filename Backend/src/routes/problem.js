const express=require("express");
const Problem=require("../models/problem");
const userAuth=require("../middlewares/auth");

const router=express.Router();

router.get("/",userAuth,async(req,res)=>{
    try {
        const problems=await Problem.find().select("title slug difficulty");
        res.json(problems);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
});

router.get("/:slug", userAuth, async (req, res) => {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug }).lean();
    if (!problem) return res.status(404).json({ message: "Problem not found" });
    problem.testCases = problem.testCases.filter((t) => !t.isHidden);
    res.json(problem);
  } catch (err) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;