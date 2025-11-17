import { useState, useEffect } from "react";
import API from "./utils/api.js";

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [report, setReport] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [newSale, setNewSale] = useState({
    amount: "",
    id_customer: "",
  });

  const fetchSales = async () => {
    setLoading(true);
    try {
      const response = await API.get("/api/sales");
      setSales(response.data.data);
      setError("");
    } catch (err) {
      setError("Error al cargar las ventas");
      setSales([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchReport = async () => {
    try {
      const response = await API.get("/api/sales/report");
      setReport(response.data.data);
    } catch (err) {
      setReport([]);
    }
  };

  useEffect(() => {
    fetchSales();
    fetchReport();
  }, []);

  const handleRegister = async () => {
    if (!newSale.amount || !newSale.id_customer) {
      alert("Every field is required");
      return;
    }
    try {
      await API.post("/api/sales", {
        amount: newSale.amount,
        id_customer: newSale.id_customer,
      });
      setNewSale({ amount: "", id_customer: "" });
      fetchSales();
      fetchReport();
    } catch (err) {
      //alert(err.response.data.message);
      setError(err.response?.data?.message || "Error registering sale");
    }
  };

  return (
    <div>
      <div>
        <h2>Sales</h2>

        <div>
          <h3>Register New Sale</h3>
          <input
            type="number"
            step="0.01"
            placeholder="Amount"
            value={newSale.amount}
            onChange={(e) => setNewSale({ ...newSale, amount: e.target.value })}
          />
          <input
            type="number"
            step="0.01"
            placeholder="customer ID"
            value={newSale.id_customer}
            onChange={(e) =>
              setNewSale({ ...newSale, id_customer: e.target.value })
            }
          />
          <button onClick={handleRegister}>Register Sale</button>
        
        {error && <p>{error}</p>}
        </div>

        <h3>Sales List</h3>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Customer</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4">Loading Sales...</td>
              </tr>
            ) : sales.length > 0 ? (
              sales.map((sale) => (
                <tr key={sale.id}>
                  <td>{sale.id}</td>
                  <td>{sale.amount}</td>
                  <td>{sale.created_at}</td>
                  <td>{sale.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">Sales not found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div>
        <h3>Sales Report by Customer</h3>
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Total Sales</th>
            </tr>
          </thead>
          <tbody>
            {report.length > 0 ? (
              report.map((r, index) => (
                <tr key={index}>
                  <td>{r.name}</td>
                  <td>{r.total_sales}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2">No report available</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Sales;
