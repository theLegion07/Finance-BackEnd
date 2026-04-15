import { createUserService, getAllUserService } from "../services/user.service"
import { Request,Response } from "express";
export const createUser = async (req:Request , res : Response) => {
  try{
    const user = await createUserService(req.body);
    console.log(user)
    res.status(201).json(user);
  }catch(err){
    res.status(500).json({message : "Error Creating the user",err})
  }
}

export const GetUser = async(req:Request , res:Response) => {
  try{
    const users = await getAllUserService();
    res.json(users)
  }catch(err){
    res.status(500).json({message : "Error Fetching the USers",err})
  }
}