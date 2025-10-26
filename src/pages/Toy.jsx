import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router';

const Toy = ({singleToy}) => {
    // console.log(singleToy);
    const {toyName,toyId,availableQuantity,price,pictureURL,rating,shortDescription,discoverMore} = singleToy
    return (
      
        <div className="max-w-sm rounded overflow-hidden shadow-lg m-4 bg-white">
      <img
        className="w-full h-48 object-cover"
        src={singleToy.pictureURL}
        alt={singleToy.toyName}
      />
      <div className="px-6 py-4">
        <div className="font-bold text-xl text-red-500 mb-2">{singleToy.toyName}</div>
        <p className="text-gray-700 text-base mb-2">{singleToy.shortDescription}</p>
        <p className="text-gray-900 font-semibold mb-1">{singleToy.price}</p>
        <p className="text-yellow-500 mb-2">Rating: {singleToy.rating} ⭐</p>
        <p className="text-pink-600 mb-2">availableQuantity:{singleToy.availableQuantity}</p>
        <button
        
          
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
            <Link to={`/toy-details/${toyId}`}>{singleToy.discoverMore}</Link>
          
        </button>
      </div>
    </div>
    );
};

export default Toy;