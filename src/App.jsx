import React from "react";
import { Route, Routes } from "react-router-dom";


import ProductDetails from "./productDetails/ProductDetails";
import Home from "./Home/Home";
import ProductCategories from "./ProductCategories/ProductCategories";

function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/productdetails" element={<ProductDetails/>}  />
      {/*  */}
      {/* <Route path="/" element={<ProductCategories/>}/> */}
    </Routes>
   
  );
}

export default App;