import { pool, sql } from "../config/dt"
import bcrypt from "bcryptjs";
export const SeedingAdmin = async() => {
  await pool.connect() ;
  const hashed = await bcrypt.hash("12345" ,10 )
  await pool.request()
  .input("name",sql.NVarChar,"adminUser")
  .input("email",sql.NVarChar,"admin@example.com")
  .input("password",sql.NVarChar , hashed)
  .input("role",sql.NVarChar,"admin")
  .query(`
     INSERT INTO Users (name , email , password , role)
     VALUES (@name , @email , @password , @role)

    `)
    console.log("Admin created Successfully")
  }

  SeedingAdmin();