import React, { useState, useEffect } from 'react';
import axios from 'axios';
axios.defaults.withCredintails = true;
import VehicleCard from '../components/VehicleCard';
import './Home.css';

const API_URL = 'http://localhost:8000/api';

const CATEGORIES = [
  'All',
  'Motorcycle',
  'Sedan',
  'Family car',
  'Private car',
  'SUV',
  'Electric',
  'Hybrid'
];

function Home() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchVehicles();
  }, [selectedCategory]);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const params = selectedCategory !== 'All' ? { category: selectedCategory } : {};
      const response = await axios.get(`${API_URL}/vehicles/`, { params });
      setVehicles(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load vehicles. Make sure the backend server is running.');
      console.error('Error fetching vehicles:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <div className="home-page page">
      <div className="container">
        {/* Hero Section */}
        <div className="home-hero">
          <h1 className="home-hero-title">Find Your Perfect Ride</h1>
          <p className="home-hero-subtitle">
            Browse thousands of vehicles from trusted sellers
          </p>
        </div>

        {/* Category Filter */}
        <div className="home-filters">
          <div className="category-tabs">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : vehicles.length === 0 ? (
          /* Empty State */
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />
              </svg>
            </div>
            <h3 className="empty-state-title">No vehicles found</h3>
            <p className="empty-state-text">
              {selectedCategory !== 'All' 
                ? `No ${selectedCategory} listings available. Try a different category.`
                : 'Be the first to list a vehicle!'}
            </p>
          </div>
        ) : (
          /* Vehicle Grid */
          <div className="home-vehicles grid grid-4">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}

        {/* Stats */}
        {!loading && vehicles.length > 0 && (
          <div className="home-stats">
            <p>Showing {vehicles.length} vehicle{vehicles.length !== 1 ? 's' : ''}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
