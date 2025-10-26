import React from 'react';

const Feature = () => {
    return (
        <div>
            <section className="bg-gradient-to-r from-pink-100 to-purple-100 py-6 px-4 sm:py-10 sm:px-8 rounded-2xl my-8 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
  <div className=" w-full md:w-1/2">
    <img
      src="https://www.basicfun.com/wp-content/uploads/2024/12/22941_CareBears_Hero_ColorSplash_Wish-1024x1024.jpg"
      alt="Safe and Certified Toys"
      className="rounded-2xl shadow-lg w-full object-cover"
    />
  </div>
  <div className="md:w-1/2 space-y-4">
    <h2 className="sm:text-3xl text-2xl font-bold text-purple-600">Safe & Certified Toys</h2>
    <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
      Every toy at <span className="font-semibold text-pink-600">Tiny Treasure</span> 
      is carefully tested and certified to ensure your child’s safety.  
      We only bring you high-quality, non-toxic, and durable toys 
      that make learning fun and safe for your little ones.
    </p>
    <ul className="list-disc pl-5 text-gray-600 text-sm sm:text-base">
      <li>Certified by international safety standards</li>
      <li>Eco-friendly and non-toxic materials</li>
      <li>Recommended by child development experts</li>
    </ul>
  </div>
</section>

        </div>
    );
};

export default Feature;