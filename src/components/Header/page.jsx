"use client"
import Link from "next/link";
import React, { useState } from "react";
import { Menu, X, Home } from "lucide-react";

const navItems = [
  "Home", "Our Projects", "Privacy Policy", 
  "Our Consortium", "Careers", "About Us"
];

function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center py-4 lg:py-5">
          
          {/* Logo - Click to Home */}
          <Link 
            href="/" 
            className="flex items-center gap-2 hover:opacity-80 transition-all p-2 -m-2 rounded-xl group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl lg:text-2xl font-black bg-gradient-to-r from-sky-800 to-blue-700 bg-clip-text text-transparent leading-tight">
                Software <br className="sm:hidden lg:block" /> Innovation
              </span>
            </div>
            <span className="sm:hidden text-lg font-bold text-sky-800">SI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center">
            <ul className="flex space-x-2 lg:space-x-6 text-base lg:text-lg font-semibold">
              {navItems.map((item, index) => (
                <li key={index} className="group">
                  <Link 
                    href={`/${item.toLowerCase().replace(/ /g, '-').replace('&', '')}`}
                    className="px-3 py-2 rounded-xl text-gray-700 hover:text-sky-700 group-hover:scale-[1.02] transition-all duration-200 flex items-center gap-1"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 -m-2 rounded-xl hover:bg-gray-100 transition-all"
          >
            {isMobileOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200/50 bg-white/80 backdrop-blur-sm">
            <ul className="flex flex-col space-y-4 pt-4">
              {navItems.map((item, index) => (
                <li key={index}>
                  <Link 
                    href={`/${item.toLowerCase().replace(/ /g, '-').replace('&', '')}`}
                    className="block px-4 py-3 text-lg font-semibold text-gray-700 hover:text-sky-700 hover:bg-sky-50 rounded-xl transition-all"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Header;
