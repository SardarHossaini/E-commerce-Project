import React, { useState, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./common/header/Header";
import Pages from "./pages/Pages";
import Cart from "./common/Cart/Cart";

// تعریف تایپ محصول
export interface Product {
  name: string;
  cover: string | undefined;
  id: number;
  title: string;
  price: number;
  thumbnail: string; // Changed from 'image' to 'thumbnail'
  description?: string;
  category?: string;
  rating?: number; // DummyJSON uses single rating number
  discountPercentage?: number; // Available from API
  images?: string[]; // Array of images
  brand?: string;
  stock?: number;
  qty?: number;
}

function App() {
  const [productItems, setProductItems] = useState<Product[]>([]);
  const [shopItems, setShopItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // state برای cart
  const [CartItem, setCartItem] = useState<Product[]>([]);

  // Fetch data from DummyJSON API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        // Transform API data to match our Product interface
        const transformedProducts: Product[] = data.products.map(
          (item: any) => ({
            id: item.id,
            title: item.title,
            price: item.price,
            thumbnail: item.thumbnail,
            description: item.description,
            category: item.category,
            rating: item.rating,
            discountPercentage: item.discountPercentage,
            images: item.images,
            brand: item.brand,
            stock: item.stock,
          })
        );

        setProductItems(transformedProducts);

        // You can separate products differently if needed
        // For example: featured products vs all shop items
        const featuredProducts = transformedProducts.slice(0, 8); // First 8 as featured
        const allShopItems = transformedProducts; // All products as shop items

        setProductItems(featuredProducts);
        setShopItems(allShopItems);

        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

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

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#e94560] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center text-red-600">
          <i className="fa fa-exclamation-triangle text-4xl mb-4"></i>
          <h2 className="text-xl font-semibold">Error loading products</h2>
          <p className="mt-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-[#e94560] text-white rounded hover:bg-[#d43a54]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider
      value={{
        productItems,
        shopItems,
        CartItem,
        addToCart,
        decreaseQty,
      }}
    >
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Pages />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </Router>
    </AppContext.Provider>
  );
}

export default App;
