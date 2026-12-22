const mongoose = require('mongoose');
const userSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            trim:true,
            maxlength:50
        },
        email:{
            type:String,
            required:true,
            trim:true,
            unique:true,
            lowercase:true
        },
        password:{
            type:String,
            required:true,
            trim:true,
            minlength:6
        }
    },{
        timeseries: true
    }
)
module.exports=mongoose.model("User",userSchema);