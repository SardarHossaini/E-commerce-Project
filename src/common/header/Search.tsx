import { useState, useEffect, useContext } from "react";
import logo from "../../components/assets/images/logo.svg";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AppContext";

const Search = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const context = useContext(AppContext);
  if (!context) throw new Error("AppContext not found");
  const { CartItem } = context;

  // Fixed Header with React state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section
        className={`search bg-white py-4 transition-all duration-300 ${
          isScrolled
            ? "fixed top-0 left-0 w-full z-50 shadow-lg border-b border-gray-100"
            : "relative"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4 md:gap-8">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="block">
                <img
                  src={logo}
                  alt="Website Logo"
                  className="h-8 md:h-10 w-auto transition-transform hover:scale-105"
                />
              </Link>
            </div>

            {/* Search Box */}
            <div className="flex-1 max-w-2xl">
              <div className="relative group">
                <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 transition-all duration-300 focus-within:border-[#e94560] focus-within:bg-white focus-within:shadow-md hover:shadow-sm">
                  <i className="fa fa-search text-gray-400 ml-4 text-sm"></i>
                  <input
                    type="text"
                    placeholder="Search and hit enter..."
                    className="w-full px-3 py-3 bg-transparent outline-none text-gray-700 placeholder-gray-500 text-sm"
                  />
                  <span className="flex items-center gap-2 px-4 py-3 text-sm text-gray-600 border-l border-gray-200 cursor-pointer hover:text-[#e94560] transition-colors whitespace-nowrap bg-gray-100">
                    All Category
                    <i className="fa fa-chevron-down text-xs ml-1"></i>
                  </span>
                </div>
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-4 md:gap-6">
              {/* User Icon */}
              <div className="hidden sm:flex">
                <div className="p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
                  <i className="fa fa-user text-gray-600 hover:text-[#e94560] text-lg"></i>
                </div>
              </div>

              {/* Cart Icon */}
              <div className="relative">
                <Link
                  to="/cart"
                  className="block p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <i className="fa fa-shopping-bag text-gray-600 hover:text-[#e94560] text-lg"></i>
                  {CartItem.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#e94560] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold shadow-sm">
                      {CartItem.length}
                    </span>
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer for fixed header */}
      {isScrolled && <div className="h-20"></div>}
    </>
  );
};

export default Search;
