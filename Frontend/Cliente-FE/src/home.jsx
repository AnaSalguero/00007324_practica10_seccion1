import { useState, useEffect } from "react";
import API from "./utils/api.js";

const Home = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchHome = async () => {
      try {
        const response = await API.get("Api/"); // <-- CORRECTO
        setMessage(response.data.message);
      } catch (err) {
        setMessage("Error conectando con el servidor");
      }
    };

    fetchHome();
  }, []);

  return (
    <div>
      <h1>Home</h1>
      <p>{message}</p>
    </div>
  );
};

export default Home;
