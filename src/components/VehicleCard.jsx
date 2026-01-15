import React from 'react';
import './VehicleCard.css';

const BACKEND_URL = 'http://localhost:8000';

function VehicleCard({ vehicle, onDelete, showDelete }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatKilometers = (km) => {
    return new Intl.NumberFormat('en-US').format(km) + ' km';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Motorcycle': '🏍️',
      'Sedan': '🚗',
      'Family car': '🚙',
      'Private car': '🚘',
      'SUV': '🚐',
      'Electric': '⚡',
      'Hybrid': '🔋'
    };
    return icons[category] || '🚗';
  };

  return (
    <div className="vehicle-card card">
      <div className="vehicle-card-image-container">
        {vehicle?.main_image ? (
      <img 
      src={`http://localhost:8000/${vehicle.main_image}`} 
      alt={vehicle.title}
      className="vehicle-card-image"
      onError={(e) => {
      e.target.onerror = null; 
      e.target.src = "https://via.placeholder.com/400x300?text=No+Image+Available";
    }}
/>
        ) : (
          <div className="vehicle-card-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>No Image</span>
          </div>
        )}
        <div className="vehicle-card-category">
          <span>{getCategoryIcon(vehicle.category)}</span>
          <span>{vehicle.category}</span>
        </div>
      </div>

      <div className="vehicle-card-content">
        <h3 className="vehicle-card-title">{vehicle.title}</h3>
        
        <div className="vehicle-card-price">{formatPrice(vehicle.price)}</div>
        
        <div className="vehicle-card-details">
          <div className="vehicle-card-detail">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span>{formatKilometers(vehicle.kilometers)}</span>
          </div>
          <div className="vehicle-card-detail">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
            <span>{vehicle.gearbox}</span>
          </div>
        </div>

        {vehicle.seller_name && (
          <div className="vehicle-card-seller">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>{vehicle.seller_name}</span>
          </div>
        )}

        {vehicle.description && (
          <p className="vehicle-card-description">
            {vehicle.description.length > 60 
            ? `${vehicle.description.substring(0, 60)}...` 
            : vehicle.description}
          </p>
          )}

        {showDelete && (
          <button 
            className="btn btn-danger vehicle-card-delete"
            onClick={() => onDelete(vehicle.id)}
          >
            Delete Listing
          </button>
        )}
      </div>
    </div>
  );
}

export default VehicleCard;