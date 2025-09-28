import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Cart = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("AppContext not found");
  const { CartItem, addToCart, decreaseQty } = context;

  const totalPrice = CartItem.reduce(
    (price, item) => price + (item.qty ?? 1) * item.price,
    0
  );

  return (
    <section className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-full">
        {/* Page Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Your Shopping Cart
          </h1>
          <p className="text-gray-600">Review and manage your items</p>
        </div>

        {/* Empty Cart State */}
        {CartItem.length === 0 && (
          <div className="text-center py-16 max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-12">
              <div className="text-8xl mb-6 text-gray-200">
                <i className="fa-solid fa-cart-shopping"></i>
              </div>
              <h1 className="text-3xl font-bold text-gray-700 mb-4">
                Your cart is empty
              </h1>
              <p className="text-gray-500 text-lg mb-6">
                No items have been added to your cart yet
              </p>
              <button className="bg-[#e94560] hover:bg-[#d43a54] text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                Start Shopping
              </button>
            </div>
          </div>
        )}

        {/* Cart with Items */}
        {CartItem.length > 0 && (
          <div className="max-w-full mx-auto">
            <div className="grid grid-cols-2 xl:grid-cols-2 gap-8">
              {/* Cart Items - Takes 3/4 of width on large screens */}
              <div className="xl:col-span-4">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="px-8 py-6 bg-gradient-to-r from-[#e94560] to-[#ff6b81]">
                    <h2 className="text-2xl font-bold text-white">
                      Shopping Cart ({CartItem.length}{" "}
                      {CartItem.length === 1 ? "item" : "items"})
                    </h2>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {CartItem.map((item) => {
                      const productQty = item.price * (item.qty ?? 1);

                      return (
                        <div
                          key={item.id}
                          className="p-8 hover:bg-gray-50 transition-colors duration-200"
                        >
                          <div className="flex flex-col lg:flex-row gap-6 items-center">
                            {/* Product Image */}
                            <div className="flex-shrink-0">
                              <div className="w-28 h-28 bg-gray-200 rounded-xl overflow-hidden shadow-md">
                                {item.images && item.images.length > 0 ? (
                                  <img
                                    src={item.images[0]}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                    <i className="fa-solid fa-image text-gray-400 text-2xl"></i>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Product Details */}
                            <div className="flex-grow text-center lg:text-left">
                              <h3 className="font-bold text-gray-800 text-xl mb-2">
                                {item.name}
                              </h3>
                              <p className="text-gray-600 mb-4 text-lg">
                                ${item.price}.00
                              </p>

                              {/* Quantity Controls */}
                              <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                                <div className="flex items-center space-x-4">
                                  <span className="text-gray-700 font-medium">
                                    Quantity:
                                  </span>
                                  <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden">
                                    <button
                                      onClick={() => decreaseQty(item)}
                                      className="px-4 py-2 hover:bg-gray-100 transition-colors duration-200 text-gray-600"
                                    >
                                      <i className="fa-solid fa-minus"></i>
                                    </button>
                                    <span className="px-4 py-2 border-x border-gray-300 min-w-[50px] text-center font-medium">
                                      {item.qty ?? 1}
                                    </span>
                                    <button
                                      onClick={() => addToCart(item)}
                                      className="px-4 py-2 hover:bg-gray-100 transition-colors duration-200 text-gray-600"
                                    >
                                      <i className="fa-solid fa-plus"></i>
                                    </button>
                                  </div>
                                </div>

                                <div className="text-center lg:text-right">
                                  <p className="text-gray-500">Item Total</p>
                                  <p className="font-bold text-gray-800 text-xl">
                                    ${productQty}.00
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Remove Button */}
                            <div className="flex-shrink-0">
                              <button className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-3 bg-gray-100 hover:bg-gray-200 rounded-full">
                                <i className="fa-solid fa-xmark text-lg"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Cart Summary - Takes 1/4 of width on large screens */}
              <div className="xl:col-span-2">
                <div className="bg-white rounded-xl shadow-lg sticky top-8">
                  <div className="px-6 py-4 bg-gradient-to-r from-[#e94560] to-[#ff6b81] rounded-t-xl">
                    <h2 className="text-xl font-bold text-white">
                      Order Summary
                    </h2>
                  </div>

                  <div className="p-6">
                    {/* Price Breakdown */}
                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-gray-700">
                        <span>Subtotal ({CartItem.length} items)</span>
                        <span className="font-medium">${totalPrice}.00</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Shipping</span>
                        <span className="text-green-600 font-medium">Free</span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Tax estimate</span>
                        <span>${(totalPrice * 0.08).toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center border-t border-gray-200 pt-4 mb-6">
                      <span className="font-bold text-gray-800 text-lg">
                        Total
                      </span>
                      <span className="text-2xl font-bold text-gray-900">
                        ${(totalPrice * 1.08).toFixed(2)}
                      </span>
                    </div>

                    {/* Checkout Button */}
                    <button className="w-full bg-[#e94560] hover:bg-[#d43a54] text-white font-bold py-4 px-4 rounded-xl transition-colors duration-200 mb-4 shadow-md hover:shadow-lg">
                      Proceed to Checkout
                    </button>

                    {/* Continue Shopping */}
                    <button className="w-full border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-xl transition-colors duration-200">
                      Continue Shopping
                    </button>

                    {/* Security Note */}
                    <div className="mt-4 text-center">
                      <p className="text-xs text-gray-500 flex items-center justify-center">
                        <i className="fa-solid fa-lock mr-1"></i>
                        Secure checkout guaranteed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Features Section */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center xl:col-span-2">
                <div className="text-3xl text-[#e94560] mb-3">
                  <i className="fa-solid fa-truck"></i>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Free Shipping</h3>
                <p className="text-gray-600 text-sm">On all orders over $50</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 text-center xl:col-span-2">
                <div className="text-3xl text-[#e94560] mb-3">
                  <i className="fa-solid fa-rotate-left"></i>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Easy Returns</h3>
                <p className="text-gray-600 text-sm">30-day return policy</p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6 text-center xl:col-span-2">
                <div className="text-3xl text-[#e94560] mb-3">
                  <i className="fa-solid fa-shield-alt"></i>
                </div>
                <h3 className="font-bold text-gray-800 mb-2">Secure Payment</h3>
                <p className="text-gray-600 text-sm">Your data is protected</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;
