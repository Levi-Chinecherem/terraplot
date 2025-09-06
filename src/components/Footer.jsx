// components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-green-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">TerraPlot</h3>
            <p className="text-green-200">Connecting land sellers with potential buyers through a seamless platform.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-green-200 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/listings" className="text-green-200 hover:text-white transition-colors">Browse Land</Link></li>
              <li><Link to="/add-listing" className="text-green-200 hover:text-white transition-colors">Sell Land</Link></li>
              <li><Link to="/about" className="text-green-200 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-green-200 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <address className="text-green-200 not-italic">
              <p>123 Land Street</p>
              <p>Terratown, TP 12345</p>
              <p className="mt-2">Email: info@terraplot.com</p>
              <p>Phone: (123) 456-7890</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-green-700 mt-8 pt-6 text-center text-green-300">
          <p>&copy; {new Date().getFullYear()} TerraPlot. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;