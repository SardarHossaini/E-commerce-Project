import React, { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./common/header/Header";
import Pages from "./pages/Pages";
import Data from "./components/Data";
import Sdata from "./components/shops/Sdata";
import Cart from "./common/Cart/Cart";

// تعریف تایپ محصول
export interface Product {
  id: number;
  name: string;
  price: number | string;
  discount?: number; // Changed type from string to number
  cover?: string;
  qty?: number;
}

function App() {
  const { productItems } = Data;
  const { shopItems } = Sdata;

  // state برای cart
  const [CartItem, setCartItem] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    const productExit = CartItem.find((item) => item.id === product.id);
    if (productExit) {
      setCartItem(
        CartItem.map((item) =>
          item.id === product.id
            ? { ...productExit, qty: (productExit.qty || 0) + 1 }
            : item
        )
      );
    } else {
      setCartItem([...CartItem, { ...product, qty: 1 }]);
    }
  };

  const decreaseQty = (product: Product) => {
    const productExit = CartItem.find((item) => item.id === product.id);
    if (!productExit) return;

    if ((productExit.qty || 0) === 1) {
      setCartItem(CartItem.filter((item) => item.id !== product.id));
    } else {
      setCartItem(
        CartItem.map((item) =>
          item.id === product.id
            ? { ...productExit, qty: (productExit.qty || 0) - 1 }
            : item
        )
      );
    }
  };

  return (
    <Router>
      <Header CartItem={CartItem} />
      <Routes>
        <Route
          path="/"
          element={
            <Pages
              productItems={productItems}
              addToCart={addToCart}
              CartItem={CartItem}
              shopItems={shopItems}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              CartItem={CartItem}
              addToCart={addToCart}
              decreaseQty={decreaseQty}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
