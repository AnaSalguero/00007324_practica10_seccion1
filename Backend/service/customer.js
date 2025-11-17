import {pool} from "../data/DB/connection.js";

export const customerExists = async (id) => {
  const query = "SELECT id FROM customers WHERE id = $1";
  const result = await pool.query(query, [id]);

  return result.rowCount > 0; 
}