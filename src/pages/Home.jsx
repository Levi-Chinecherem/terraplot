// pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import FeaturedListings from '../components/FeaturedListings';

const Home = ({ listings }) => {
  const featuredListings = listings.slice(0, 3); // Show first 3 as featured

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Plot of Land</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">TerraPlot connects land sellers with buyers in a simple, efficient marketplace.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/listings" className="bg-white text-green-800 px-6 py-3 rounded-lg font-semibold hover:bg-green-100 transition-colors">
              Browse Land
            </Link>
            <Link to="/add-listing" className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors">
              Sell Your Land
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-green-800">Why Choose TerraPlot?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-white shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Transactions</h3>
              <p className="text-green-700">Our platform ensures safe and secure transactions between buyers and sellers.</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-white shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Search</h3>
              <p className="text-green-700">Find the perfect land with our advanced filtering and search tools.</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-white shadow-md">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quick Process</h3>
              <p className="text-green-700">List your land or make an offer quickly and efficiently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 bg-green-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-green-800">Featured Land Listings</h2>
          <p className="text-center text-green-700 mb-12 max-w-2xl mx-auto">Explore some of our most attractive land offerings available on the platform.</p>
          
          <FeaturedListings listings={featuredListings} />
          
          <div className="text-center mt-8">
            <Link to="/listings" className="inline-block bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors">
              View All Listings
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-green-800">Ready to Find or Sell Land?</h2>
          <p className="text-xl text-green-700 mb-8 max-w-2xl mx-auto">Join thousands of satisfied users who have successfully bought or sold land through our platform.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/listings" className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition-colors">
              Browse Land
            </Link>
            <Link to="/add-listing" className="bg-white border-2 border-green-700 text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              List Your Land
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;