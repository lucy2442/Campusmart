import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-lg font-bold mb-4">CampusMart</h2>
          <p className="text-sm text-gray-200">
            CampusMart is your trusted campus marketplace where students can buy, sell, and exchange goods and services easily and safely.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/post-item" className="hover:underline">Post Item</Link></li>
            <li><Link to="/free-zone" className="hover:underline">Free Zone</Link></li>
            <li><Link to="/services" className="hover:underline">Services</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-bold mb-4">Contact</h2>
          <p>Email: <a href="mailto:info@campusmart.com" className="hover:underline">info@campusmart.com</a></p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: Your College Campus</p>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-bold pb-4">Follow Us</h2>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-blue-600 transition"><FaFacebookF /></a>
            <a href="#" className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-pink-500 transition"><FaInstagram /></a>
            <a href="#" className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-sky-400 transition"><FaTwitter /></a>
            <a href="#" className="p-2 bg-white/20 rounded-full hover:bg-white hover:text-blue-700 transition"><FaLinkedinIn /></a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 text-center py-4 text-sm text-gray-200">
        © {new Date().getFullYear()} CampusMart. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
