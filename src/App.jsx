import React from "react";
import { Route, Routes } from "react-router-dom";

import ProductDetails from "./productDetails/ProductDetails";
import Home from "./Home/Home";
import ProductCategories from "./ProductCategories/ProductCategories";
import AuthPage from "./RegisterPage/AuthPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/productdetails" element={<ProductDetails />} />
      <Route path="/product-categories" element={<ProductCategories />} />

      {/* */}
      <Route path="/auth-page" element={<AuthPage />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage />} />
    </Routes>
  );
}

export default App;