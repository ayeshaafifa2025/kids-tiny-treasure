import React from 'react';
import { NavLink } from 'react-router';

const Offers = () => {
    return (
        <div>
            <section className="bg-gradient-to-r from-purple-100 to-pink-100 py-10 px-5 rounded-2xl my-10 text-center">
  <h2 className="text-3xl font-bold text-pink-600 mb-4">Exciting Offers & Coupons!</h2>
  <p className="text-gray-700 mb-6">
    Grab amazing discounts on your favorite toys.  
    Hurry up — offers are available for a limited time only!
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-purple-600">Soft Plush Toys</h3>
      <p className="text-gray-600">Get <span className="font-bold text-pink-500">20% OFF</span> this week!</p>
    </div>
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-purple-600">Educational Toys</h3>
      <p className="text-gray-600">Enjoy <span className="font-bold text-pink-500">15% OFF</span> on all sets!</p>
    </div>
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <h3 className="text-xl font-semibold text-purple-600">Outdoor Games</h3>
      <p className="text-gray-600">Flat <span className="font-bold text-pink-500">25% OFF</span> — limited offer!</p>
    </div>
  </div>

  <div className="mt-8">
    <NavLink
      to="/special/coupons" className="nav-link inline-block bg-gradient-to-r from-purple-500 to-pink-400 text-white font-semibold px-6 py-3 rounded-full shadow hover:opacity-90 transition"
    >
      Find Coupon Codes
    </NavLink>
  </div>
</section>

        </div>
    );
};

export default Offers;