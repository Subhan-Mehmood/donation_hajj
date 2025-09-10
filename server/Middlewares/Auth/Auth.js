
const adminModel = require('../../models/admin.model')
const seekerModel = require('../../models/seeker.model')
const donorModel = require('../../models/donor.model')

const jwt = require('jsonwebtoken')

module.exports.AuthMiddleware = async (req,res,next)=>{
    
    // Get token from request
    const token = req.headers.authorization?.split(" ")[1];
      // if no token is there we will return unauthorized
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
     try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const admin = await adminModel.findById(decoded._id)

    if (!admin) {
      return res.status(401).json({ message: "Unauthorized - Admin not found" });
    }
   req.admin = admin 
   // calling next to pass the control 
    return next()

} catch(error){
   return res.status(401).json({message:"Unauthorized"})
}
}
module.exports.AuthMiddlewareDonor = async (req,res,next)=>{
    
    // Get token from request
    const token = req.headers.authorization?.split(" ")[1];
      // if no token is there we will return unauthorized
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
     try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const donor = await donorModel.findById(decoded._id)

    if (!donor) {
      return res.status(401).json({ message: "Unauthorized - donor not found" });
    }
   req.donor = donor 
   // calling next to pass the control 
    return next()

} catch(error){
   return res.status(401).json({message:"Unauthorized"})
}
}

module.exports.AuthMiddlewareSeeker = async (req,res,next)=>{
    
    // Get token from request
    const token = req.headers.authorization?.split(" ")[1];
      // if no token is there we will return unauthorized
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
     try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    const seeker = await seekerModel.findById(decoded._id)

    if (!seeker) {
      return res.status(401).json({ message: "Unauthorized - seeker not found" });
    }
   req.seeker = seeker 
   // calling next to pass the control 
    return next()

} catch(error){
   return res.status(401).json({message:"Unauthorized"})
}
}
