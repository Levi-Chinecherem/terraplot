// pages/Listings.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ListingCard from '../components/ListingCard';

const Listings = ({ listings }) => {
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    minSize: '',
    maxSize: '',
    location: ''
  });

  const [sortBy, setSortBy] = useState('newest');

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const filteredListings = listings.filter(listing => {
    return (
      (filters.minPrice === '' || listing.price >= Number(filters.minPrice)) &&
      (filters.maxPrice === '' || listing.price <= Number(filters.maxPrice)) &&
      (filters.minSize === '' || listing.size >= Number(filters.minSize)) &&
      (filters.maxSize === '' || listing.size <= Number(filters.maxSize)) &&
      (filters.location === '' || listing.location.toLowerCase().includes(filters.location.toLowerCase()))
    );
  });

  // Sort listings based on selected option
  const sortedListings = [...filteredListings].sort((a, b) => {
    switch (sortBy) {
      case 'priceLowHigh':
        return a.price - b.price;
      case 'priceHighLow':
        return b.price - a.price;
      case 'sizeLowHigh':
        return a.size - b.size;
      case 'sizeHighLow':
        return b.size - a.size;
      case 'newest':
        return new Date(b.dateAdded) - new Date(a.dateAdded);
      case 'oldest':
        return new Date(a.dateAdded) - new Date(b.dateAdded);
      default:
        return 0;
    }
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-green-800">Land Listings</h1>
        <Link 
          to="/add-listing"
          className="mt-4 md:mt-0 bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition-colors flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
          </svg>
          List Your Land
        </Link>
      </div>
      
      {/* Filters and Sorting */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h2 className="text-xl font-semibold text-green-800 mb-4 md:mb-0">Filter Listings</h2>
          
          <div className="flex items-center">
            <label className="text-sm font-medium text-green-700 mr-2" htmlFor="sort">
              Sort by:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={handleSortChange}
              className="p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priceLowHigh">Price: Low to High</option>
              <option value="priceHighLow">Price: High to Low</option>
              <option value="sizeLowHigh">Size: Small to Large</option>
              <option value="sizeHighLow">Size: Large to Small</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-green-700 mb-1">Min Price</label>
            <input
              type="number"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleFilterChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="$0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-green-700 mb-1">Max Price</label>
            <input
              type="number"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="$999,999"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-green-700 mb-1">Min Size (acres)</label>
            <input
              type="number"
              name="minSize"
              value={filters.minSize}
              onChange={handleFilterChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-green-700 mb-1">Max Size (acres)</label>
            <input
              type="number"
              name="maxSize"
              value={filters.maxSize}
              onChange={handleFilterChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="100+"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-green-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={handleFilterChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="City, State"
            />
          </div>
        </div>
        
        <div className="flex justify-end mt-4">
          <button 
            onClick={() => setFilters({
              minPrice: '',
              maxPrice: '',
              minSize: '',
              maxSize: '',
              location: ''
            })}
            className="text-green-700 hover:text-green-800 font-medium"
          >
            Clear All Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-green-700">
          Showing {sortedListings.length} of {listings.length} listings
          {filters.location && ` in "${filters.location}"`}
          {(filters.minPrice || filters.maxPrice) && ` with price ${filters.minPrice ? `above $${filters.minPrice}` : ''}${filters.minPrice && filters.maxPrice ? ' and ' : ''}${filters.maxPrice ? `below $${filters.maxPrice}` : ''}`}
        </p>
      </div>

      {/* Listings */}
      {sortedListings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedListings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <svg className="w-16 h-16 text-green-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <p className="text-green-700 text-xl mb-2">No listings match your filters.</p>
          <p className="text-green-600 mb-6">Try adjusting your search criteria or clear all filters.</p>
          <button 
            onClick={() => setFilters({
              minPrice: '',
              maxPrice: '',
              minSize: '',
              maxSize: '',
              location: ''
            })}
            className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Listings;