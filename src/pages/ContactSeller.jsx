// pages/ContactSeller.jsx
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const ContactSeller = ({ getListingById }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = getListingById(id);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!listing) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-green-800 mb-4">Listing Not Found</h1>
          <p className="text-green-700 mb-6">The listing you're trying to contact doesn't exist.</p>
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send the message to the seller
    console.log('Message sent:', { listingId: id, ...formData });
    setIsSubmitted(true);
    
    // Simulate saving to localStorage
    const existingInquiries = JSON.parse(localStorage.getItem('terraPlotInquiries') || '[]');
    const newInquiry = {
      id: Date.now(),
      listingId: parseInt(id),
      listingTitle: listing.title,
      ...formData,
      date: new Date().toISOString()
    };
    localStorage.setItem('terraPlotInquiries', JSON.stringify([...existingInquiries, newInquiry]));
  };

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-green-800 mb-4">Message Sent Successfully!</h1>
            <p className="text-green-700 mb-6">
              Your inquiry about "{listing.title}" has been sent to the seller. 
              They should contact you within 1-2 business days.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => navigate('/listings')}
                className="bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition-colors"
              >
                Browse More Listings
              </button>
              <button 
                onClick={() => navigate('/')}
                className="bg-white border-2 border-green-700 text-green-700 px-6 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                Return to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-green-700 hover:text-green-800 mb-6"
      >
        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        Back to Listing
      </button>

      <div className="max-w-3xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h1 className="text-2xl font-bold text-green-800 mb-2">Contact Seller</h1>
          <p className="text-green-700 mb-6">You're inquiring about: <span className="font-semibold">{listing.title}</span></p>
          
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-green-700 font-medium mb-2" htmlFor="name">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
                  required
                />
              </div>
              
              <div>
                <label className="block text-green-700 font-medium mb-2" htmlFor="email">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
                  required
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-green-700 font-medium mb-2" htmlFor="phone">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-green-700 font-medium mb-2" htmlFor="message">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
                placeholder={`I'm interested in ${listing.title} and would like to know more about...`}
                required
              ></textarea>
            </div>
            
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
        
        <div className="bg-green-100 p-6 rounded-lg">
          <h2 className="text-lg font-semibold text-green-800 mb-4">Tips for a Successful Inquiry</h2>
          <ul className="list-disc list-inside text-green-700 space-y-2">
            <li>Introduce yourself and your interest in the property</li>
            <li>Ask specific questions about the land</li>
            <li>Mention your intended use for the property</li>
            <li>Include your timeline for purchasing</li>
            <li>Provide your preferred method of contact</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContactSeller;