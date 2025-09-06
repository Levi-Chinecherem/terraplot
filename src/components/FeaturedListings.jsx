// components/FeaturedListings.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const FeaturedListings = ({ listings }) => {
  if (listings.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-green-700">No listings available yet. Be the first to add one!</p>
        <Link to="/add-listing" className="inline-block mt-4 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors">
          Add a Listing
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {listings.map((listing) => (
        <div key={listing.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="h-48 overflow-hidden">
            <img 
              src={listing.imageUrl || 'https://via.placeholder.com/400x300?text=Land+Image'} 
              alt={listing.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="text-xl font-semibold text-green-800 mb-2">{listing.title}</h3>
            <p className="text-green-700 mb-2">{listing.location}</p>
            <p className="text-green-700 mb-4">{listing.size} acres</p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-green-800">${listing.price.toLocaleString()}</span>
              <Link 
                to={`/listings`} 
                className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 transition-colors"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturedListings;