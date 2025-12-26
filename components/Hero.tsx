
import React from 'react';
import { MessageCircle, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-white pt-12 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-50 text-blue-900 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
              Serving Indiranagar Since 1995
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-blue-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl mb-2">
              Mayur Stationery
            </h1>
            <p className="text-2xl font-bold text-orange-500 sm:text-3xl md:text-4xl mb-6">
              Premium Stationery for Indiranagar
            </p>
            <p className="mt-6 text-lg text-gray-500 sm:text-xl">
              School supplies, art materials, and office essentials delivered right to your door. Quality you can trust, prices you'll love.
            </p>
            <div className="mt-8 sm:flex sm:justify-center lg:justify-start gap-4">
              <div className="rounded-md shadow">
                <a
                  href="https://wa.me/919876543210"
                  className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-green-600 hover:bg-green-700 md:text-lg transition-transform hover:scale-105"
                >
                  <MessageCircle className="mr-2" />
                  Order on WhatsApp
                </a>
              </div>
              <div className="mt-3 sm:mt-0">
                <a
                  href="#products"
                  className="w-full flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-semibold rounded-lg text-gray-700 bg-white hover:bg-gray-50 md:text-lg"
                >
                  View Catalog
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="text-green-500 mr-2" size={20} />
                <span>Same day delivery</span>
              </div>
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="text-green-500 mr-2" size={20} />
                <span>Genuine Brands</span>
              </div>
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="text-green-500 mr-2" size={20} />
                <span>Bulk Orders</span>
              </div>
              <div className="flex items-center text-gray-600">
                <CheckCircle2 className="text-green-500 mr-2" size={20} />
                <span>Affordable Pricing</span>
              </div>
            </div>
          </div>

          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-2xl shadow-2xl overflow-hidden transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=800&q=80"
                alt="Stationery Store"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
