import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 m-0 p-0">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        
        {/* Logo */}
        <Link 
          to="/" 
          className="text-2xl font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
        >
          CampusMart
        </Link>

        {/* Links */}
        <div className="hidden md:flex space-x-6 font-medium text-gray-700">
          <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <Link to="/post-item" className="hover:text-indigo-600 transition-colors">Post Item</Link>
          <Link to="/free-zone" className="hover:text-indigo-600 transition-colors">Free Zone</Link>
          <Link to="/services" className="hover:text-indigo-600 transition-colors">Services</Link>
          <Link to="/chat" className="hover:text-indigo-600 transition-colors">Chat</Link>
        </div>

        {/* Buttons */}
        <div>
          <Link
            to="/login"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
