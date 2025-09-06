// components/ListingCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
      <Link to={`/listing/${listing.id}`}>
        <div className="h-48 overflow-hidden">
          <img 
            src={listing.imageUrl || 'https://via.placeholder.com/400x300?text=Land+Image'} 
            alt={listing.title} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
            }}
          />
        </div>
      </Link>
      
      <div className="p-4 flex-grow flex flex-col">
        <Link to={`/listing/${listing.id}`} className="group">
          <h3 className="text-xl font-semibold text-green-800 mb-2 group-hover:text-green-600 transition-colors">
            {listing.title}
          </h3>
        </Link>
        
        <p className="text-green-700 mb-2 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
          {listing.location}
        </p>
        
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-green-100 p-2 rounded text-center">
            <p className="text-sm text-green-600">Price</p>
            <p className="font-bold text-green-800">${listing.price.toLocaleString()}</p>
          </div>
          <div className="bg-green-100 p-2 rounded text-center">
            <p className="text-sm text-green-600">Size</p>
            <p className="font-bold text-green-800">{listing.size} acres</p>
          </div>
        </div>
        
        <p className="text-green-600 mb-4 line-clamp-3 flex-grow">{listing.description}</p>
        
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-green-200">
          <span className="text-sm text-green-500">Listed {formatDate(listing.dateAdded)}</span>
          <Link 
            to={`/contact/${listing.id}`}
            className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 transition-colors text-sm"
          >
            Contact Seller
          </Link>
        </div>
        
        <div className="mt-3">
          <Link 
            to={`/listing/${listing.id}`}
            className="block text-center text-green-700 hover:text-green-800 font-medium text-sm"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;