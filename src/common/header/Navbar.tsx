import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Categories Dropdown */}
            <div className="flex items-center gap-2 cursor-pointer group relative">
              <div className="flex items-center gap-2 px-4 py-2 bg-[#e94560] text-white rounded-lg hover:bg-[#d43a54] transition-colors duration-200">
                <span className="fa-solid fa-border-all text-sm"></span>
                <h4 className="font-semibold text-sm whitespace-nowrap">
                  Categories
                </h4>
                <i className="fa fa-chevron-down text-xs ml-1 transition-transform group-hover:rotate-180"></i>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="hidden lg:flex">
              <ul className="flex items-center gap-8">
                <li>
                  <Link
                    to="/"
                    className="text-gray-700 hover:text-[#e94560] font-medium transition-colors duration-200 capitalize"
                  >
                    home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pages"
                    className="text-gray-700 hover:text-[#e94560] font-medium transition-colors duration-200 capitalize"
                  >
                    pages
                  </Link>
                </li>
                <li>
                  <Link
                    to="/user"
                    className="text-gray-700 hover:text-[#e94560] font-medium transition-colors duration-200 capitalize"
                  >
                    user account
                  </Link>
                </li>
                <li>
                  <Link
                    to="/vendor"
                    className="text-gray-700 hover:text-[#e94560] font-medium transition-colors duration-200 capitalize"
                  >
                    vendor account
                  </Link>
                </li>
                <li>
                  <Link
                    to="/track"
                    className="text-gray-700 hover:text-[#e94560] font-medium transition-colors duration-200 capitalize"
                  >
                    track my order
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-gray-700 hover:text-[#e94560] font-medium transition-colors duration-200 capitalize"
                  >
                    contact
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? (
                <i className="fas fa-times text-gray-700 text-lg"></i>
              ) : (
                <i className="fas fa-bars text-gray-700 text-lg"></i>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden transition-all duration-300 overflow-hidden ${
              mobileMenu ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"
            }`}
          >
            <ul className="flex flex-col gap-3">
              <li>
                <Link
                  to="/"
                  className="block py-3 px-4 text-gray-700 hover:text-[#e94560] hover:bg-gray-50 rounded-lg font-medium transition-all duration-200 capitalize"
                  onClick={() => setMobileMenu(false)}
                >
                  home
                </Link>
              </li>
              <li>
                <Link
                  to="/pages"
                  className="block py-3 px-4 text-gray-700 hover:text-[#e94560] hover:bg-gray-50 rounded-lg font-medium transition-all duration-200 capitalize"
                  onClick={() => setMobileMenu(false)}
                >
                  pages
                </Link>
              </li>
              <li>
                <Link
                  to="/user"
                  className="block py-3 px-4 text-gray-700 hover:text-[#e94560] hover:bg-gray-50 rounded-lg font-medium transition-all duration-200 capitalize"
                  onClick={() => setMobileMenu(false)}
                >
                  user account
                </Link>
              </li>
              <li>
                <Link
                  to="/vendor"
                  className="block py-3 px-4 text-gray-700 hover:text-[#e94560] hover:bg-gray-50 rounded-lg font-medium transition-all duration-200 capitalize"
                  onClick={() => setMobileMenu(false)}
                >
                  vendor account
                </Link>
              </li>
              <li>
                <Link
                  to="/track"
                  className="block py-3 px-4 text-gray-700 hover:text-[#e94560] hover:bg-gray-50 rounded-lg font-medium transition-all duration-200 capitalize"
                  onClick={() => setMobileMenu(false)}
                >
                  track my order
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="block py-3 px-4 text-gray-700 hover:text-[#e94560] hover:bg-gray-50 rounded-lg font-medium transition-all duration-200 capitalize"
                  onClick={() => setMobileMenu(false)}
                >
                  contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
