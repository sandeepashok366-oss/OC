import React from "react";
import { Route, Routes } from "react-router-dom";

import ProductDetails from "./productDetails/ProductDetails";
import Home from "./Home/Home";
import ProductCategories from "./ProductCategories/ProductCategories";
import AuthPage from "./RegisterPage/AuthPage";
import AddToCart from "./Productcart/AddToCart";
import Wishlist from "./Productcart/Wishlist";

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
      <Route path="/addtocart" element = {<AddToCart/>}   />
      <Route path="/wish-list" element = {<Wishlist/>}    />
    </Routes>
  );
}

export default App;