import React from "react";
import Home from "../components/MainPage/Home";
import FlashDeals from "../components/flashDeals/FlashDeals";
import TopCate from "../components/top/TopCate";
import NewArrivals from "../components/newarrivals/NewArrivals";
import Discount from "../components/discount/Discount";
import Shop from "../components/shops/Shop";
import Annocument from "../components/annocument/Annocument";
import Wrapper from "../components/wrapper/Wrapper";

import type { Product } from "../App"; // Assuming Product interface is defined in App.tsx
// Assuming Product interface is defined in App.tsx

interface PagesProps {
  productItems: Product[];
  addToCart: (product: Product) => void;
  CartItem: Product[];
  shopItems: Product[]; // Assuming shopItems also conform to Product type
}

const Pages: React.FC<PagesProps> = ({
  productItems,
  addToCart,
  shopItems,
}) => {
  return (
    <>
      <Home />
      <FlashDeals productItems={productItems} addToCart={addToCart} />
      <TopCate />
      <NewArrivals />
      <Discount />
      <Shop shopItems={shopItems} addToCart={addToCart} />
      <Annocument />
      <Wrapper />
    </>
  );
};
export default Pages;
