import React from "react";
import { Route, Routes } from "react-router-dom";


import ProductDetails from "./productDetails/ProductDetails";
import Home from "./Home/Home";

function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/productdetails" element={<ProductDetails/>}  />
    </Routes>
   
  );
}

export default App;