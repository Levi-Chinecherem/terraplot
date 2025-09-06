// pages/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-green-800">About TerraPlot</h1>
      
      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-green-700">Our Mission</h2>
          <p className="text-green-600 mb-4">
            TerraPlot was founded with a simple mission: to make buying and selling land easier, more transparent, and more accessible for everyone.
          </p>
          <p className="text-green-600">
            We believe that finding the perfect piece of land shouldn't be a complicated process. Our platform connects landowners directly with potential buyers, eliminating unnecessary intermediaries and costs.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-green-700">How It Works</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-green-600 mb-2">For Sellers</h3>
              <p className="text-green-600">
                Listing your land on TerraPlot is simple. Just create an account, provide details about your property, upload photos, and set your asking price. Your listing will be visible to thousands of potential buyers.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-green-600 mb-2">For Buyers</h3>
              <p className="text-green-600">
                Browse our extensive database of land listings across the country. Use our powerful search tools to filter by location, price, size, and other criteria. When you find a property you're interested in, contact the seller directly through our secure messaging system.
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-green-700">Our Team</h2>
          <p className="text-green-600 mb-4">
            TerraPlot was created by a team of real estate professionals, technologists, and designers who saw an opportunity to improve the land buying and selling process.
          </p>
          <p className="text-green-600">
            With decades of combined experience in real estate and technology, we've built a platform that addresses the pain points of traditional land transactions while maintaining the personal touch that's so important in these significant decisions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;