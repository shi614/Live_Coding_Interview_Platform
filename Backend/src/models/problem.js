const mongoose=require("mongoose");
const problemSchema=new mongoose.Schema({
    title:{type:String,required:true},
    slug:{type:String,required:true,unique:true},
    difficulty:{type:String,enum:["Easy","Medium","Hard"],required:true},
    description:{type:String,required:true},
    functionName:{type:String,required:true},
    starterCode:{type:String,required:true},
    testCases: [
    {
      input: { type: Array, required: true },
      expected: { type: mongoose.Schema.Types.Mixed, required: true },
      isHidden: { type: Boolean, default: false },
    },
  ],
})
module.exports=mongoose.model("Problem",problemSchema);