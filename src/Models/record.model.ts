import { pool, sql } from "../config/dt"

export const createRecordQuery = async(data : any) => {
  await pool.connect();

  const result = await pool.request()
  .input("user_id",sql.Int,data.user_id)
  .input("amount",sql.Float,data.amount)
  .input("type",sql.NVarChar,data.type)
  .input("category", sql.NVarChar, data.category)
  .input("date",sql.Date , data.date)
  .input("notes",sql.NVarChar,data.notes)
  .query(`
     INSERT INTO FinancialRecords (user_id , amount , type , category , date , notes )
     VALUES (@user_id , @amount , @type , @category , @date, @notes);

     SELECT SCOPE_IDENTITY() as id ; 
    
    `)

    return result.recordset[0];
}

export const getRecordsQuery  = async(filters : any) => {
  await pool.connect() ;

  let query = `SELECT * FROM FinancialRecords WHERE is_deleted =0 `;

  const request = pool.request();

  if(filters.type){
    query += " AND type = @type";
    request.input("type",sql.NVarChar,filters.type);
  }

  if(filters.category){
    query += " AND category = @category";
    request.input("category",sql.NVarChar,filters.category);
  }

  if(filters.startDate && filters.endDate){
    query += " AND date BETWEEN @startDate AND @endDate";
    request.input("startDate", sql.Date, filters.startDate);
    request.input("endDate", sql.Date, filters.endDate);
  }

  if(filters.search){
    query+= " AND notes LIKE @search";
    request.input("search",sql.NVarChar,`%${filters.search}%`);
  }

  const page = Number(filters.page) || 1 ;
  const limit = Number(filters.limit) || 10 ; 
  const offset = (page - 1) * limit ; 

  query += `
     ORDER BY created_at DESC
     OFFSET ${offset} ROWS FETCH NEXT ${limit} ROWS ONLY
  `
  const result = await request.query(query);

  return result.recordset;
}

export const updateRecordQuery = async(id : number , data : any) => {
  await pool.connect();

  await pool.request()
     .input("id",sql.Int,id)
     .input("amount",sql.Decimal(10,2),data.amount)
     .input("type",sql.NVarChar,data.type)
     .input("category",sql.NVarChar,data.category)
     .input("date",sql.Date,data.date)
     .input("notes",sql.NVarChar,data.notes)
     .query(
      `
      UPDATE FinancialRecords
      SET amount = @amount , 
      type = @type , 
      category = @category , 
      date = @date , 
      notes = @notes 
      WHERE id = @id 

      `
     );

     return {message : "Record Updated Successfully"}
}

export const deleteRecordQuery = async(id : number) => {
  await pool.connect();

  await pool.request()
  .input("id",sql.Int,id)
  .query(
    `
    UPDATE FinancialRecords
      SET is_deleted = 1
      WHERE id = @id
    `
  )

  return {message : "Record Deleted Successfully- it is soft Delete"}
}