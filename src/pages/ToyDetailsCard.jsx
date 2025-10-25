import React from 'react';

const ToyDetailsCard = ({findToy}) => {
    // console.log(findToy);
    const {toyId,toyName,price,rating,pictureURL,longDescription , sellerName, sellerEmail, availableQuantity, subCategory} = findToy;

    return (
        <div>
             <div className="flex justify-center items-center min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl bg-white rounded-2xl shadow-lg overflow-hidden">
        <img
          src={findToy.pictureURL}
          alt={findToy.toyName}
          className="w-full h-80 object-cover"
        />
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            {findToy.toyName}
          </h2>
          <p className="text-gray-600 mb-4 text-justify">{findToy.longDescription}</p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-700 mb-6">
            <p>
              <span className="font-semibold">💰 Price:</span> {findToy.price}
            </p>
            <p>
              <span className="font-semibold">⭐ Rating:</span> {findToy.rating}
            </p>
            <p>
              <span className="font-semibold">📦 Available:</span>{" "}
              {findToy.availableQuantity}
            </p>
            <p>
              <span className="font-semibold">🏷️ Category:</span>{" "}
              {findToy.subCategory}
            </p>
            <p>
              <span className="font-semibold">👤 Seller:</span>{" "}
              {findToy.sellerName}
            </p>
            <p>
              <span className="font-semibold">✉️ Email:</span>{" "}
              {findToy.sellerEmail}
            </p>
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={() => window.history.back()}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-5 rounded-lg"
            >
              ← Back
            </button>

            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg">
              Add to Cart 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
        </div>
    );
};

export default ToyDetailsCard;