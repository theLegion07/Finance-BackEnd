import { pool } from "../config/dt"

export const getDashboardStatsQuery = async() => {
  await pool.connect();

  const result = await pool.request()
  .query(`
       SELECT 
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS total_income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS total_expense,
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) -
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS net_balance
    FROM FinancialRecords WHERE is_deleted = 0  ;
    `)

    return result.recordset[0];

}