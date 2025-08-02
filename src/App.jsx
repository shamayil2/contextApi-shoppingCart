import { useState } from "react";
import NavBar from "./components/NavBar";
import CartProvider from "./contexts/CartContext";
import ProductListing from "./pages/ProductListing";
import Cart from "./pages/Cart";
import Home from "./pages/Home"
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  
   
  return (
    <>
      <BrowserRouter>
        <CartProvider>
         <Routes>
           <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/products" element={<ProductListing />} />
          </Routes>
        </CartProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
