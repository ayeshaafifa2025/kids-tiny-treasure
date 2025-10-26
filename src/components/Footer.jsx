import React from 'react';
import {  NavLink } from 'react-router';

const Footer = () => {
    return (
        <div className="bg-gray-800 text-gray-100 mt-10">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

     
      <div>
        <h3 className="text-xl font-bold mb-3">Tiny Treasure</h3>
        <p className="text-gray-400 text-sm">
          Bringing joy and smiles <br /> with safe and fun toys <br /> for your little ones.  <br />
          Shop our collection and <br /> find the perfect gift today!
        </p>
        </div>

        <div>
  <h3 className="text-xl font-bold mb-3">Quick Links</h3>
  

<ul className="space-y-2 text-gray-400">
  <li>
    <NavLink to="/quick/about" className="nav-link">
      About Us
    </NavLink>
  </li>
  <li>
    <NavLink to="/quick/contact" className="nav-link">
      Contact Us
    </NavLink>
  </li>
  <li>
    <NavLink to="/quick/terms" className="nav-link">
      Terms & Conditions
    </NavLink>
  </li>
  <li>
    <NavLink to="/quick/privacy" className="nav-link">
      Privacy Policy
    </NavLink>
  </li>
</ul>


</div>
     

      
      <div>
        <h3 className="text-xl font-bold mb-3">Follow Us</h3>
        <div className="flex flex-col space-y-2 text-gray-400">
  <a href="https://facebook.com" className="hover:text-blue-500 transition-colors">Facebook</a> 
  <a href="https://instagram.com" className="hover:text-pink-500 transition-colors">Instagram</a>
  <a href="https://twitter.com" className="hover:text-blue-400 transition-colors">X</a>
  <a href="https://youtube.com" className="hover:text-red-500 transition-colors">YouTube</a>
</div>
      </div>

    </div>
    
    <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
      &copy; {new Date().getFullYear()} Tiny Treasure. All rights reserved.
    </div>
  </div>
</div>

    );
};

export default Footer;