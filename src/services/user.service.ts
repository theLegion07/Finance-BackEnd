import bcrypt from "bcryptjs";
import { createUserQuery, getAllUsersQuery } from "../Models/user.model";

export const createUserService = async  (data : any) => {
  const hashedPassword = await bcrypt.hash(data.password,10);
  return await createUserQuery({...data,
    password : hashedPassword 
  });
}

export const getAllUserService = async () => {
  return await getAllUsersQuery();
}