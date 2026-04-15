import { Request , Response , NextFunction } from "express"
import jwt from "jsonwebtoken"
const JWT_SECRET = process.env.JWT_TOKEN || "secret";
export const authenticate = (req : any , res : Response , next : NextFunction) => {
  const authHeader = req.headers.authorization ; 
  if(!authHeader){
  return  res.status(401).json({message : "No token is Provided"})
  }
  const token = authHeader.split(" ")[1] || "";

  try{
    const decoded =  jwt.verify(token,JWT_SECRET)
    req.user = decoded ;
    next();
  }catch (err){
    return res.status(401).json({ message: "Invalid token" });
  }
}