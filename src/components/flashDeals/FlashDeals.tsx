import React, { useContext, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AppContext } from "../../context/AppContext";

interface ArrowProps {
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

const SampleNextArrow: React.FC<ArrowProps> = (props) => {
  const { onClick } = props;
  return (
    <div
      className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10"
      onClick={onClick}
    >
      <button className="bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:bg-[#e94560] hover:text-white transition-all duration-300 group">
        <i className="fa fa-long-arrow-alt-right group-hover:translate-x-1 transition-transform"></i>
      </button>
    </div>
  );
};

const SamplePrevArrow: React.FC<ArrowProps> = (props) => {
  const { onClick } = props;
  return (
    <div
      className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10"
      onClick={onClick}
    >
      <button className="bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:bg-[#e94560] hover:text-white transition-all duration-300 group">
        <i className="fa fa-long-arrow-alt-left group-hover:-translate-x-1 transition-transform"></i>
      </button>
    </div>
  );
};

const FlashDeals = () => {
  const [count, setCount] = useState(0);
  const [likedProducts, setLikedProducts] = useState<Set<number>>(new Set());

  const toggleLike = (productId: number) => {
    setLikedProducts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
        setCount((prevCount) => Math.max(0, prevCount - 1));
      } else {
        newSet.add(productId);
        setCount((prevCount) => prevCount + 1);
      }
      return newSet;
    });
  };

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const context = useContext(AppContext);
  if (!context) throw new Error("AppContext not found");
  const { productItems, addToCart } = context;

  return (
    <section className="pt-12 mx-auto">
      <div className="bg-white rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6 border-b pb-4">
          <div className="bg-[#e94560] text-white rounded-full p-3 text-2xl">
            <i className="fa fa-bolt"></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Flash Deals</h1>
        </div>
        <div className=" px-4 my-4">
          <Slider {...settings}>
            {productItems.map((product) => {
              const isLiked = likedProducts.has(product.id);
              return (
                <div key={product.id} className="px-2">
                  <div className="bg-white rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-2 group my-3">
                    {/* Product Image */}
                    <div className="relative rounded-t-2xl">
                      <span className="absolute top-3 left-3 bg-[#e94560] text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                        {product.discountPercentage}% Off
                      </span>

                      <img
                        src={
                          product.images && product.images.length > 0
                            ? product.images[0]
                            : "/placeholder-image.jpg"
                        }
                        alt={product.title}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />

                      {/* Like Button */}
                      <div className="absolute top-3 right-3">
                        <button
                          onClick={() => toggleLike(product.id)}
                          className="bg-white bg-opacity-90 w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors duration-200"
                        >
                          <i
                            className={`fa-heart ${
                              isLiked
                                ? "fa-solid text-red-500"
                                : "fa-regular text-gray-600"
                            } transition-all duration-300`}
                          ></i>
                        </button>
                      </div>

                      {/* Add to Cart Button on Hover */}
                      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-[#e94560] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#d43a54] transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center gap-2"
                        >
                          <i className="fa fa-plus text-sm"></i>
                          Add to Cart
                        </button>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="p-6">
                      <h3 className="font-semibold text-lg text-gray-800 line-clamp-2 mb-4">
                        {product.title}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center mb-3">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className={`fa fa-star ${
                                i < Math.floor(product.rating || 0)
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              } text-sm`}
                            ></i>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 ml-2">
                          ({product.rating})
                        </span>
                      </div>

                      {/* Price and Add to Cart */}
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-2xl font-bold text-[#e94560]">
                            ${product.price}
                          </h4>
                          {product.discountPercentage && (
                            <span className="text-sm text-gray-500 line-through">
                              $
                              {(
                                product.price /
                                (1 - product.discountPercentage / 100)
                              ).toFixed(2)}
                            </span>
                          )}
                        </div>

                        {/* Mobile Add to Cart Button */}
                        <button
                          onClick={() => addToCart(product)}
                          className="lg:hidden bg-[#e94560] text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#d43a54] transition-colors duration-200"
                        >
                          <i className="fa fa-plus"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default FlashDeals;
