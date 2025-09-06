// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Listings from './pages/Listings';
import ListingDetail from './pages/ListingDetail';
import ContactSeller from './pages/ContactSeller';
import AddListing from './pages/AddListing';
import About from './pages/About';
import Contact from './pages/Contact';


// Sample initial data
const initialListings = [
  {
    id: 1,
    title: "Secluded Forest Retreat",
    description: "Beautiful 20-acre wooded property with a small creek running through the northern section. Perfect for building a private cabin or retreat center. Property has road access and is partially cleared.",
    price: 85000,
    size: 20,
    location: "Bend, Oregon",
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    dateAdded: "2023-05-15T10:30:00.000Z"
  },
  {
    id: 2,
    title: "Flat Buildable Acreage",
    description: "10 acres of perfectly flat, cleared land ready for development. All utilities available at road. Zoned for residential use. Great location just 15 minutes from town center.",
    price: 120000,
    size: 10,
    location: "Austin, Texas",
    imageUrl: "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    dateAdded: "2023-06-02T14:22:00.000Z"
  },
  {
    id: 3,
    title: "Waterfront Property",
    description: "Stunning 5-acre property with 300 feet of lake frontage. Includes a small dock and sandy beach area. Mature trees provide privacy and beautiful views of the water.",
    price: 225000,
    size: 5,
    location: "Traverse City, Michigan",
    imageUrl: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    dateAdded: "2023-06-10T09:45:00.000Z"
  },
  {
    id: 4,
    title: "Mountain View Parcel",
    description: "15 acres with breathtaking mountain views. Property slopes gently toward the south, perfect for solar design. Includes a year-round spring and abundant wildlife.",
    price: 95000,
    size: 15,
    location: "Denver, Colorado",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    dateAdded: "2023-06-18T16:10:00.000Z"
  },
  {
    id: 5,
    title: "Agricultural Land",
    description: "50 acres of fertile soil, previously used for organic vegetable production. Includes irrigation rights and two small outbuildings. Excellent for farming or ranching.",
    price: 175000,
    size: 50,
    location: "Fresno, California",
    imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    dateAdded: "2023-06-25T11:30:00.000Z"
  },
  {
    id: 6,
    title: "Desert Retreat Land",
    description: "40 acres of unique desert landscape with stunning rock formations. Property has well rights and is accessible by maintained dirt road. Perfect for off-grid living.",
    price: 45000,
    size: 40,
    location: "Tucson, Arizona",
    imageUrl: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    dateAdded: "2023-07-03T13:15:00.000Z"
  }
];

function App() {
  const [listings, setListings] = useState([]);

  // Load listings from localStorage on initial render
  useEffect(() => {
    const loadListings = () => {
      try {
        const savedListings = localStorage.getItem('terraPlotListings');
        if (savedListings) {
          setListings(JSON.parse(savedListings));
        } else {
          setListings(initialListings);
          localStorage.setItem('terraPlotListings', JSON.stringify(initialListings));
        }
      } catch (error) {
        console.error('Error loading listings:', error);
        setListings(initialListings);
      }
    };

    loadListings();
  }, []);

  // Save listings to localStorage whenever they change
  useEffect(() => {
    if (listings.length > 0) {
      localStorage.setItem('terraPlotListings', JSON.stringify(listings));
    }
  }, [listings]);

  const addListing = (newListing) => {
    const listingWithId = {
      ...newListing,
      id: Date.now(),
      dateAdded: new Date().toISOString()
    };
    setListings([...listings, listingWithId]);
  };

  // Function to get a specific listing by ID
  const getListingById = (id) => {
    return listings.find(listing => listing.id === parseInt(id));
  };

  return (
    <Router>
      <div className="min-h-screen bg-green-50 flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home listings={listings} />} />
            <Route path="/listings" element={<Listings listings={listings} />} />
            <Route 
              path="/listing/:id" 
              element={<ListingDetail getListingById={getListingById} />} 
            />
            <Route 
              path="/contact/:id" 
              element={<ContactSeller getListingById={getListingById} />} 
            />
            <Route path="/add-listing" element={<AddListing addListing={addListing} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;