import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaUser, FaSignInAlt, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../Auth/AuthProvider";
import { useCart } from "../context/CartContext";
import logo from "../assets/logo.jpeg";

export function Header() {
  const [query, setQuery] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const [showAuthMenu, setShowAuthMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  const handleSearch = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="bg-white shadow p-2 sm:p-4 sticky top-0 z-50">
      {/* Main Header Row */}
      <div className="container mx-auto flex items-center justify-between gap-2">
        {/* Logo - Left */}
        <Link to="/" className="flex items-center flex-shrink-0">
          <img 
            src={logo} 
            alt="Bookshop Logo" 
            className="h-10 w-20 sm:h-12 sm:w-24 lg:h-16 lg:w-32 object-contain"
          />
        </Link>

        {/* Search Bar - Middle */}
        <form onSubmit={handleSearch} className="flex flex-1 max-w-xs sm:max-w-md lg:max-w-lg mx-2 sm:mx-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-2 py-1 sm:px-3 sm:py-2 text-xs sm:text-sm lg:text-base border border-red-300 rounded-l-md focus:outline-none bg-white text-gray-900"
            placeholder="Search books..."
          />
          <button
            type="submit"
            className="bg-red-600 text-white px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm lg:text-base rounded-r-md hover:bg-red-700 transition-colors"
          >
            <span className="hidden sm:inline">Search</span>
            <span className="sm:hidden">🔍</span>
          </button>
        </form>

        {/* Right Side */}
        <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
          {/* Cart */}
          <Link to="/cart" className="relative text-gray-600 hover:text-red-600 text-lg sm:text-xl p-1">
            <FaShoppingCart />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 sm:-top-2 sm:-right-2 bg-red-600 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center font-semibold">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Auth Dropdown - Desktop */}
          <div className="hidden lg:block relative">
            <button
              onClick={() => setShowAuthMenu(!showAuthMenu)}
              className="text-gray-600 hover:text-red-600 text-xl p-1"
            >
              <FaUser />
            </button>

            {showAuthMenu && !user && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-300 shadow rounded w-40 z-50">
                <Link
                  to="/login"
                  onClick={() => setShowAuthMenu(false)}
                  className="block px-4 py-2 text-sm hover:bg-red-100 text-gray-900"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setShowAuthMenu(false)}
                  className="block px-4 py-2 text-sm hover:bg-red-100 text-gray-900"
                >
                  Register
                </Link>
              </div>
            )}

            {showAuthMenu && user && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-300 shadow rounded w-40 z-50 px-4 py-2 text-sm">
                <span className="text-gray-600 block mb-1 truncate">Hi, {user}</span>
                <button
                  onClick={() => {
                    logout();
                    setShowAuthMenu(false);
                  }}
                  className="text-red-600 hover:underline w-full text-left"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Hamburger Menu Button - Mobile Only */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden flex items-center text-gray-700 hover:text-red-600 p-2 border rounded"
          >
            {showMobileMenu ? <FaTimes className="text-lg sm:text-xl" /> : <FaBars className="text-lg sm:text-xl" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation - Only visible on large screens */}
      <div className="hidden lg:block border-t border-gray-300 mt-2 pt-2">
        <div className="container mx-auto flex justify-center relative">
          <nav className="flex space-x-8 text-lg font-semibold">
            <Link to="/" className="text-gray-700 hover:text-red-600 py-2">হোম</Link>
            <div className="relative">
              <button
                onClick={() => setShowCategories(!showCategories)}
                className="text-gray-700 hover:text-red-600 py-2"
              >
                ক্যাটাগরিস
              </button>
              {/* Categories Dropdown - Desktop */}
              {showCategories && (
                <div className="absolute top-full mt-2 bg-white border border-gray-300 rounded shadow p-4 w-80 z-50 left-1/2 transform -translate-x-1/2">
                  <ul className="grid grid-cols-2 gap-2">
                    <li><Link to="/category/novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>উপন্যাস</Link></li>
                    <li><Link to="/category/english" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>English</Link></li>
                    <li><Link to="/category/translated-novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>অনুবাদ উপন্যাস</Link></li>
                    <li><Link to="/category/islamic" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>ইসলামিক</Link></li>
                    <li><Link to="/category/romantic-thriller" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>রোমান্টিক থ্রিলার</Link></li>
                    <li><Link to="/category/horror-thriller" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>হরর থ্রিলার</Link></li>
                    <li><Link to="/category/thriller" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>থ্রিলার</Link></li>
                    <li><Link to="/category/contemporary" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>সমকালীন</Link></li>
                    <li><Link to="/category/classic-novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>চিরায়ত উপন্যাস</Link></li>
                    <li><Link to="/category/mystery-detective" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>রহস্য ও গোয়েন্দা</Link></li>
                    <li><Link to="/category/romantic-novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-1" onClick={() => setShowCategories(false)}>রোমান্টিক উপন্যাস</Link></li>
                  </ul>
                </div>
              )}
            </div>
            <Link to="/authors" className="text-gray-700 hover:text-red-600 py-2">লেখক</Link>
            <Link to="/publishers" className="text-gray-700 hover:text-red-600 py-2">প্রকাশনী</Link>
            <Link to="/campaigns" className="text-gray-700 hover:text-red-600 py-2">ক্যাম্পেইন</Link>
          </nav>
        </div>
      </div>

      {/* Mobile Hamburger Menu - Only visible on small screens */}
      {showMobileMenu && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-300 shadow-lg z-50">
          <div className="container mx-auto">
            <nav className="flex flex-col p-4 space-y-3">
              {/* Main Navigation */}
              <Link 
                to="/" 
                className="text-gray-700 hover:text-red-600 py-3 border-b border-gray-300 text-base font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                হোম
              </Link>

              {/* Categories with dropdown */}
              <div>
                <button
                  onClick={() => setShowCategories(!showCategories)}
                  className="w-full text-left text-gray-700 hover:text-red-600 py-3 border-b border-gray-300 text-base font-medium flex items-center justify-between"
                >
                  <span>ক্যাটাগরিস</span>
                  <span className="text-sm">{showCategories ? '−' : '+'}</span>
                </button>
                {showCategories && (
                  <div className="ml-4 mt-2 mb-3 bg-gray-50 rounded p-3">
                    <div className="grid grid-cols-1 gap-2">
                      <Link to="/category/novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>উপন্যাস</Link>
                      <Link to="/category/english" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>English</Link>
                      <Link to="/category/translated-novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>অনুবাদ উপন্যাস</Link>
                      <Link to="/category/islamic" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>ইসলামিক</Link>
                      <Link to="/category/romantic-thriller" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>রোমান্টিক থ্রিলার</Link>
                      <Link to="/category/horror-thriller" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>হরর থ্রিলার</Link>
                      <Link to="/category/thriller" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>থ্রিলার</Link>
                      <Link to="/category/contemporary" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>সমকালীন</Link>
                      <Link to="/category/classic-novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>চিরায়ত উপন্যাস</Link>
                      <Link to="/category/mystery-detective" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>রহস্য ও গোয়েন্দা</Link>
                      <Link to="/category/romantic-novel" className="hover:text-red-600 cursor-pointer block text-gray-900 py-2 text-sm" onClick={() => {setShowCategories(false); setShowMobileMenu(false)}}>রোমান্টিক উপন্যাস</Link>
                    </div>
                  </div>
                )}
              </div>

              <Link 
                to="/authors" 
                className="text-gray-700 hover:text-red-600 py-3 border-b border-gray-300 text-base font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                লেখক
              </Link>

              <Link 
                to="/publishers" 
                className="text-gray-700 hover:text-red-600 py-3 border-b border-gray-300 text-base font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                প্রকাশনী
              </Link>

              <Link 
                to="/campaigns" 
                className="text-gray-700 hover:text-red-600 py-3 border-b border-gray-300 text-base font-medium"
                onClick={() => setShowMobileMenu(false)}
              >
                ক্যাম্পেইন
              </Link>

              {/* Auth Section for Mobile */}
              <div className="pt-2">
                {user ? (
                  <div className="space-y-2">
                    <div className="text-gray-600 text-sm">
                      Hi, <span className="font-semibold">{user}</span>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setShowMobileMenu(false);
                      }}
                      className="w-full text-left text-red-600 hover:underline py-2 text-base font-medium"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      onClick={() => setShowMobileMenu(false)}
                      className="block text-gray-700 hover:text-red-600 py-2 text-base font-medium"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setShowMobileMenu(false)}
                      className="block text-gray-700 hover:text-red-600 py-2 text-base font-medium"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
