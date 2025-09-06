// pages/AddListing.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddListing = ({ addListing }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    size: '',
    location: '',
    imageUrl: ''
  });
  const [imagePreview, setImagePreview] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Update image preview when image URL changes
    if (name === 'imageUrl') {
      setImagePreview(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newListing = {
      ...formData,
      price: Number(formData.price),
      size: Number(formData.size)
    };
    addListing(newListing);
    navigate('/listings');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-green-800">List Your Land</h1>
      
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4 text-green-700">Property Information</h2>
          </div>
          
          <div className="md:col-span-1">
            <label className="block text-green-700 font-medium mb-2" htmlFor="title">
              Listing Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              required
            />
          </div>
          
          <div className="md:col-span-1">
            <label className="block text-green-700 font-medium mb-2" htmlFor="location">
              Location *
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="City, State"
              required
            />
          </div>
          
          <div className="md:col-span-1">
            <label className="block text-green-700 font-medium mb-2" htmlFor="price">
              Price ($) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              required
            />
          </div>
          
          <div className="md:col-span-1">
            <label className="block text-green-700 font-medium mb-2" htmlFor="size">
              Size (acres) *
            </label>
            <input
              type="number"
              id="size"
              name="size"
              value={formData.size}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-green-700 font-medium mb-2" htmlFor="description">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              required
            ></textarea>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-green-700 font-medium mb-2" htmlFor="imageUrl">
              Image URL
            </label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full p-2 border border-green-300 rounded focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="https://example.com/image.jpg"
            />
          </div>
          
          {imagePreview && (
            <div className="md:col-span-2">
              <p className="text-green-700 font-medium mb-2">Image Preview</p>
              <div className="h-48 overflow-hidden rounded-lg border border-green-300">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL';
                  }}
                />
              </div>
            </div>
          )}
          
          <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/listings')}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-800 transition-colors"
            >
              Add Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddListing;