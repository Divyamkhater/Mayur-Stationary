
import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center">
                <ShoppingBag className="text-white w-6 h-6" />
              </div>
              <div>
                <span className="text-2xl font-bold text-blue-900 block leading-none">MAYUR</span>
                <span className="text-sm font-semibold text-orange-500 uppercase tracking-widest">Stationery</span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-600 hover:text-blue-900 font-medium">Home</a>
            <a href="#products" className="text-gray-600 hover:text-blue-900 font-medium">Products</a>
            <a href="#reviews" className="text-gray-600 hover:text-blue-900 font-medium">Reviews</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-900 font-medium">Contact</a>
            <a
              href="https://wa.me/919876543210"
              className="bg-green-600 text-white px-5 py-2.5 rounded-full font-semibold flex items-center gap-2 hover:bg-green-700 transition-colors"
            >
              <Phone size={18} />
              WhatsApp Us
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 focus:outline-none"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-600 hover:bg-blue-50">Home</a>
            <a href="#products" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-600 hover:bg-blue-50">Products</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-600 hover:bg-blue-50">Reviews</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-gray-600 hover:bg-blue-50">Contact</a>
            <div className="px-3 py-3">
              <a
                href="https://wa.me/919876543210"
                className="w-full bg-green-600 text-white px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
