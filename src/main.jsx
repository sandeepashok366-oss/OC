import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import {WishlistProvider} from "./Custom/WishlistContext.jsx";

import { CartProvider } from "./Custom/useCart";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
   
 
   <CartProvider>
    <WishlistProvider>
      <App />
    </WishlistProvider>
  </CartProvider>
     
    </BrowserRouter>
  </StrictMode>
);