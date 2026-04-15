import { Request,Response } from "express"
import { loginService } from "../services/auth.service";

export const login = async (req  :Request , res : Response) => {
  try{
    const {email , password} = req.body ;
    const result = await loginService(email,password)
    return res.json(result)
  }catch (err){
    res.status(401).json({message : err})
  }
}