import { pool } from "../data/DB/connection.js";
import { customerExists } from "../service/customer.js";

export const registerSale = async (req, res) => {
  const {amount,id_customer} = req.body;
  
  if ((amount == null) || (id_customer == null)) {
      return res.status(400).json({
        success: false,
        message: "Every field is required",
    });
  }

  if (amount <= 0) {
    return res.status(400).json({
      success: false,
      message: "Amount must be greater than zero",
    });
  }

  const exists = await customerExists(id_customer);
    if (!exists) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
    });
  }
    
  const result = await pool.query(
    "INSERT INTO sales (amount, created_at, id_customer) VALUES ($1, NOW(), $2) RETURNING *",
    [amount, id_customer]
  );

  res.status(201).json({
    success: true,
    message: "Sale registered",
    data: result.rows[0],
  });
};

export const getSale = async (req, res) => {
  try {
    const query = "SELECT s.id, s.amount, s.created_at, c.name FROM sales s JOIN customers c ON s.id_customer = c.id";
    const result = await pool.query(query);

    return res.status(200).json({
      success: true,
      message: `${result.rows.length} sales found`,
      data: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching Sales",
      error: error.message,
    });
  }  
};

export const salesReport =async (req, res) =>{
    try{
        const query = `SELECT c.name, SUM(s.amount) AS total_sales
        FROM sales s
        JOIN customers c ON s.id_customer = c.id
        GROUP BY c.name`;
        const result = await pool.query(query);
        return res.status(200).json({
            success: true,
            message: `${result.rows.length} sales report found`,
            data: result.rows,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching sales report",
            error: error.message,
        });
    }
}