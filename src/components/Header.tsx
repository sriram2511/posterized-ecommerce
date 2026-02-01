import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CartDrawer } from './CartDrawer';

export const Header = () => {
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* Main Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <button
              onClick={() => navigate('/')}
              className="text-2xl md:text-3xl font-black tracking-tight hover:opacity-80 transition-opacity"
            >
              <span className="bg-black text-white px-3 py-1 rounded">
                POSTERIZED
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 text-sm">
              <button
                onClick={() => navigate('/products')}
                className="hover:text-purple-600 transition-colors"
              >
                Shop Posters ▼
              </button>
              <button className="hover:text-purple-600 transition-colors">
                Mini Posters Collections ▼
              </button>
              <button className="hover:text-purple-600 transition-colors">
                Retro Photo Prints ▼
              </button>
              <button className="hover:text-purple-600 transition-colors">
                Custom Posters ▼
              </button>
              <button className="hover:text-purple-600 transition-colors">
                Stickers
              </button>
              <button className="hover:text-purple-600 transition-colors">
                Bulk Posters
              </button>
              <button className="hover:text-purple-600 transition-colors">
                Reviews
              </button>
              <button className="hover:text-purple-600 transition-colors">
                Help Center ▼
              </button>
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center gap-4">
              {/* Search Icon */}
              <button className="hover:text-purple-600 transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              {/* Account Icon */}
              <button className="hover:text-purple-600 transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </button>

              {/* Cart Icon */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative hover:text-purple-600 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {cart.itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.itemCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="lg:hidden border-t py-4 space-y-2">
              <button
                onClick={() => {
                  navigate('/products');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Shop Posters
              </button>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Mini Posters Collections
              </button>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Retro Photo Prints
              </button>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Custom Posters
              </button>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Stickers
              </button>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Bulk Posters
              </button>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Reviews
              </button>
              <button className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Help Center
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Purple Scrolling Banner */}
      <div className="bg-purple-700 text-white py-2 overflow-hidden">
        <div className="animate-scroll whitespace-nowrap">
          <span className="inline-block px-4">
            BUY 3 GET 3 FREE! | BUY 10 GET 25 FREE! | BUY 40 GET 50 FREE! | FREE DELIVERY FOR PREPAID ORDERS | + FREE DELIVERY FOR PREPAID ORDERS | BUY 3 GET 3 FREE! | BUY 10 GET 25 FREE! | BUY 40 GET 50 FREE!
          </span>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};
