import { pool } from "../data/DB/connection.js";

export const deleteUser = (req, resp) => {
  const id = parseInt(req.params.id)

  pool.query('DELETE FROM users WHERE id = $1', [id], (error, results) => {
    if (error) {
      throw error
    }
    resp.status(200).send(`User deleted with ID: ${id}`)
  })
}
