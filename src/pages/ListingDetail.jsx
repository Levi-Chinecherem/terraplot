// pages/ListingDetail.jsx
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const ListingDetail = ({ getListingById }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = getListingById(id);

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-green-800 mb-4">Listing Not Found</h1>
          <p className="text-green-700 mb-6">The listing you're looking for doesn't exist or has been removed.</p>
          <Link 
            to="/listings" 
            className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors"
          >
            Browse All Listings
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-green-700 hover:text-green-800 mb-6"
      >
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        Back to Listings
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="h-64 md:h-96 overflow-hidden">
            <img 
              src={listing.imageUrl || 'https://via.placeholder.com/800x400?text=Land+Image'} 
              alt={listing.title} 
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/800x400?text=Image+Not+Available';
              }}
            />
          </div>
          
          <div className="p-6">
            <h1 className="text-3xl font-bold text-green-800 mb-2">{listing.title}</h1>
            <p className="text-green-700 mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              {listing.location}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-100 p-4 rounded-lg text-center">
                <p className="text-sm text-green-600">Price</p>
                <p className="text-2xl font-bold text-green-800">${listing.price.toLocaleString()}</p>
              </div>
              <div className="bg-green-100 p-4 rounded-lg text-center">
                <p className="text-sm text-green-600">Size</p>
                <p className="text-2xl font-bold text-green-800">{listing.size} acres</p>
              </div>
              <div className="bg-green-100 p-4 rounded-lg text-center">
                <p className="text-sm text-green-600">Listed On</p>
                <p className="text-lg font-semibold text-green-800">{formatDate(listing.dateAdded)}</p>
              </div>
            </div>
            
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-green-800 mb-3">Description</h2>
              <p className="text-green-700 leading-relaxed">{listing.description}</p>
            </div>
            
            <div className="border-t border-green-200 pt-6">
              <h2 className="text-xl font-semibold text-green-800 mb-4">Property Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-green-700">
                    <span className="font-semibold">Type:</span> Land
                  </p>
                  <p className="text-green-700">
                    <span className="font-semibold">Status:</span> Available
                  </p>
                </div>
                <div>
                  <p className="text-green-700">
                    <span className="font-semibold">Zoning:</span> Residential
                  </p>
                  <p className="text-green-700">
                    <span className="font-semibold">Access:</span> Road
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            to={`/contact/${listing.id}`}
            className="bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-center hover:bg-green-800 transition-colors"
          >
            Contact Seller
          </Link>
          <button className="bg-white border-2 border-green-700 text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
            Save to Favorites
          </button>
        </div>
        
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-green-800 mb-6">Similar Listings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* In a real app, you would show actual similar listings */}
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-green-700">More listings would be displayed here based on location, price, or size.</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p className="text-green-700">Browse all listings to find more properties that match your criteria.</p>
            </div>
          </div>
          <div className="text-center mt-6">
            <Link 
              to="/listings"
              className="inline-block bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition-colors"
            >
              View All Listings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;