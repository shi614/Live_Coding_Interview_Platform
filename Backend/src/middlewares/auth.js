const jwt= require("jsonwebtoken");
const userAuth=(req,res,next)=>{
  try{
    const {token} =req.cookies;
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    req.userId=decoded.id;
    next()
  }catch(err){
    res.status(401).json({message:"Please Login"})
  }
}
module.exports=userAuth;