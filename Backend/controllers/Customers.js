import {pool} from "../data/DB/connection.js";

export const getCustomers = async (req, res) => {
  try {
    const query = "SELECT * FROM customers";
    const result = await pool.query(query);

    return res.status(200).json({
      success: true,
      message: `${result.rows.length} customers found`,
      data: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching customers",
      error: error.message,
    });
  }
};

export const getCustomerByCode = async (req, res) => {
  const {code} = req.query;
  if (code == null) {
      return res.status(400).json({
        success: false,
        message: "Code is required",
    });
  }
  try{
    const query = "SELECT * FROM customers WHERE code = $1";
    const result = await pool.query(query, [code]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Customer found",
      data: result.rows[0],
    });
  }
  catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching customer by code",
      error: error.message,
    });
  }
};