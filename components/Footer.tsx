
import React from 'react';
import { ShoppingBag, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-900 rounded flex items-center justify-center">
              <ShoppingBag className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-blue-900">MAYUR <span className="text-orange-500">STATIONERY</span></span>
          </div>

          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Mayur Stationery. All rights reserved.
          </div>

          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-blue-900 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-blue-900 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-blue-900 transition-colors"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-gray-500 text-sm">
          <p className="font-bold">Mayur Stationery</p>
          <p>#805, 9th A Main Rd,</p>
          <p>Near Nagarjuna Hotel,</p>
          <p>Indiranagar, Bengaluru, Karnataka 560038</p>
          <p className="mt-2">
            <a href="tel:+919844416436" className="text-blue-900 font-bold hover:text-orange-500 transition-colors">
              +91 98444 16436
            </a>
          </p>
        </div>
        <div className="mt-4 text-center text-xs text-gray-400 uppercase tracking-widest">
          Premium Stationery & Supplies in the heart of Indiranagar
        </div>
      </div>
    </footer>
  );
};

export default Footer;
