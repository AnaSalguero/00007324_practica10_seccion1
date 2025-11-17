import { useState, useEffect } from "react";
import API from "./utils/api.js";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState("");
  const [searchCode, setSearchCode] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const response = await API.get("/api/customers");
      setCustomers(response.data.data);
    } catch (err) {
      setError("Error fetching customers");
    } finally {
      setLoading(false);
    }
  };

  const searchCustomer = async () => {
    if (!searchCode){
      alert("Code is required"); 
      return;
    }
    try {
      const response = await API.get(
        `/api/customers/search?code=${searchCode}`
      );
      setSearchResult(response.data.data);
      setError("");
    } catch (err) {
      setError("Customer not found");
      setSearchResult(null);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div>
      <h2>Clientes</h2>
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Code</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="5">Loading customers...</td>
            </tr>
          ) : customers.length > 0 ? (
            customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>{customer.address}</td>
                <td>{customer.phone}</td>
                <td>{customer.code}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">customers not found</td>
            </tr>
          )}
        </tbody>
      </table>

      <h3>Search customer by code</h3>
      <input
        type="text"
        placeholder="Customer code"
        value={searchCode}
        onChange={(e) => setSearchCode(e.target.value)}
      />
      <button onClick={searchCustomer}>Search</button>
      {searchResult && (
        <div>
          <h4>Resultado de la búsqueda:</h4>
          <table>
            <thead>
              <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Code</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{searchResult.id}</td>
                <td>{searchResult.name}</td>
                <td>{searchResult.address}</td>
                <td>{searchResult.phone}</td>
                <td>{searchResult.code}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {error && <p>{error}</p>}
    </div>
  );
};
export default Customers;
