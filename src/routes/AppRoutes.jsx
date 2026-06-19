import {Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import ProductDetails from "../pages/ProductDetails";
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Cart from "../pages/Cart";

export default function AppRoutes() {
  return (
    <div>
      

      <Routes>
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/" element={<Home />} />
        <Route path="/" element={<Shop />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
  </div>
  );
}