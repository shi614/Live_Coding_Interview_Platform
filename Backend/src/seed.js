require("dotenv").config();
const mongoose=require("mongoose");
const connectDB=require("./config/db");
const Problem=require("./models/problem");


const problems = [
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "Easy",
    description: "Un do numbers ke index return karo jinka sum target ho.",
    functionName: "twoSum",
    starterCode: "function twoSum(nums, target) {\n  \n}",
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { input: [[3, 2, 4], 6], expected: [1, 2], isHidden: true },
    ],
  },
];
const seed= async()=>{
  await connectDB();
  await Problem.deleteMany({});
  await Problem.insertMany(problems);
  console.log("Problems Added");
  await mongoose.disconnect();
}
seed().catch((err)=>{
    console.error(err);
    process.exit(1);
});