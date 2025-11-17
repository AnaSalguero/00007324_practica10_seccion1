import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./home.jsx";
import Login from "./Login.jsx";
import Protected from "./Protected";
import Customers from "./Customers.jsx";
import Sales from "./Sales.jsx";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/protected" element={<Protected />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/sales" element={<Sales />} />
    </Routes>
  </Router>
);

export default App;