import React from 'react';


const Coupons = () => {
    return (
<div>
    

    <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  <div className="bg-gradient-to-r from-pink-400 to-purple-400 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300 flex flex-col justify-between">
    <div>
      <h2 className="text-2xl font-bold mb-2">Welcome Saver</h2>
      <p className="text-lg font-medium mb-2">Spend ৳500 or more</p>
      <p className="text-xl font-semibold mb-3">Get 5% OFF</p>
    </div>
    <div className="bg-white text-purple-700 rounded-md py-2 px-4 font-bold tracking-wider text-center">
      Code: WELCOME5
    </div>
  </div>

  <div className="bg-gradient-to-r from-purple-400 to-pink-400 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300 flex flex-col justify-between">
    <div>
      <h2 className="text-2xl font-bold mb-2">Double Delight</h2>
      <p className="text-lg font-medium mb-2">Buy more than 1 item</p>
      <p className="text-xl font-semibold mb-3">Get 10% OFF</p>
    </div>
    <div className="bg-white text-purple-700 rounded-md py-2 px-4 font-bold tracking-wider text-center">
      Code: BUY2GET10
    </div>
  </div>

  <div className="bg-gradient-to-r from-pink-500 to-orange-400 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300 flex flex-col justify-between">
    <div>
      <h2 className="text-2xl font-bold mb-2">Big Spender</h2>
      <p className="text-lg font-medium mb-2">Spend over ৳2000</p>
      <p className="text-xl font-semibold mb-3">Get 20% Cashback</p>
    </div>
    <div className="bg-white text-purple-700 rounded-md py-2 px-4 font-bold tracking-wider text-center">
      Code: BIG20
    </div>
  </div>

  <div className="bg-gradient-to-r from-yellow-400 to-pink-400 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300 flex flex-col justify-between">
    <div>
      <h2 className="text-2xl font-bold mb-2">Festival Offer</h2>
      <p className="text-lg font-medium mb-2">Available during holidays</p>
      <p className="text-xl font-semibold mb-3">Flat 15% OFF</p>
    </div>
    <div className="bg-white text-purple-700 rounded-md py-2 px-4 font-bold tracking-wider text-center">
      Code: FESTIVAL15
    </div>
  </div>

  <div className="bg-gradient-to-r from-purple-500 to-indigo-400 text-white p-6 rounded-2xl shadow-lg hover:scale-105 transform transition duration-300 flex flex-col justify-between">
    <div>
      <h2 className="text-2xl font-bold mb-2">Super Parent Deal</h2>
      <p className="text-lg font-medium mb-2">Spend ৳3000+ on kids’ essentials</p>
      <p className="text-xl font-semibold mb-3">25% OFF + Free Gift 🎁</p>
    </div>
    <div className="bg-white text-purple-700 rounded-md py-2 px-4 font-bold tracking-wider text-center">
      Code: PARENT25
    </div>
  </div>
</div>

        </div>
</div>


        
    );
};

export default Coupons;