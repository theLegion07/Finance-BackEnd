import { pool,sql } from "../config/dt"

export const createUserQuery = async (user : any) => {
  await pool.connect();
  const result = await pool.request()
  .input("name",sql.NVarChar , user.name )
  .input("email",sql.NVarChar,user.email)
  .input("password",sql.NVarChar,user.password)
  .input("role",sql.NVarChar,user.role)
  .query(
    `INSERT INTO Users(name,email,password,role) 
     values(@name , @email , @password , @role);
     SELECT SCOPE_IDENTITY() as id ; 
     `);
  return result.recordset[0];
}
export const getAllUsersQuery = async () => {
  await pool.connect();

  const result = await pool.request().query(`
    SELECT id, name, email, role, status, created_at FROM Users
  `);

  return result.recordset;
};

export const findUserByEmail = async (email :string) => {
  await pool.connect();

  const result = await pool.request().input("email",sql.NVarChar,email).query(`
     SELECT * FROM Users Where email = @email 
    `)

    return result.recordset[0];
}