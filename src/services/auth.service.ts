import "dotenv/config"
import jwt from "jsonwebtoken"
import { findUserByEmail } from "../Models/user.model"

const JWT_SECRET:string = process.env.JWT_TOKEN || "secret"
export const loginService = async (email : string , password : string) => {
    const user = await findUserByEmail(email);

    if(!user){
      throw Error("User not found")
    }
      const token = jwt.sign({
        id : user.id ,
        role : user.role
      },
    JWT_SECRET,
  {expiresIn : "1d"})    

  return {token} ; 
}