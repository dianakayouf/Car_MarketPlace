import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AddVehicle.css';

const API_URL = 'http://localhost:8000/api';

const CATEGORIES = [
  'Motorcycle', 'Sedan', 'Family car', 'Private car', 'SUV', 'Electric', 'Hybrid'
];

const GEARBOX_OPTIONS = ['Automatic', 'Manual'];

function AddVehicle() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    kilometers: '',
    gearbox: 'Automatic',
    category: 'Sedan'
  });
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length + images.length > 5) {
      setError('Maximum 5 images allowed');
      return;
    }
    const newImages = [...images, ...files];
    setImages(newImages);
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreviews([...imagePreviews, ...previews]);
  };

  const removeImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
    const newPreviews = [...imagePreviews];
    URL.revokeObjectURL(newPreviews[index]);
    newPreviews.splice(index, 1);
    setImagePreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) {
      setError('Please upload at least one image');
      return;
    }
    setLoading(true);
    setError('');

    try {
      // 1. Get the token from LocalStorage
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error("You must be logged in to post a vehicle");
      }

      // 2. Prepare FormData (This is the binary format for files)
      const submitData = new FormData();
      
      // Append text fields individually (Important for FastAPI Form)
      submitData.append('title', formData.title);
      submitData.append('description', formData.description || "");
      submitData.append('price', formData.price);
      submitData.append('kilometers', formData.kilometers);
      submitData.append('gearbox', formData.gearbox);
      submitData.append('category', formData.category);
      
      // 3. Append the primary image (singular 'image' to match backend)
      submitData.append('image', images[0]);

      // 4. Send the request
      await axios.post(`${API_URL}/vehicles/`, submitData, { 
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data' // Tells browser how to package the binary
        }
      });
      
      navigate('/my-listings');
    } catch (err) {
      console.error("Upload error:", err.response || err);
      const errorMessage = err.response?.data?.detail || err.message || 'Failed to create listing.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-vehicle-page page">
      <div className="container">
        <div className="add-vehicle-container">
          <div className="page-header">
            <h1 className="page-title">Sell Your Vehicle</h1>
            <p className="page-subtitle">Fill in the details below to list your vehicle</p>
          </div>
          
          {error && <div className="alert alert-error">{error}</div>}
          
          <form onSubmit={handleSubmit} className="add-vehicle-form">
            <div className="form-group">
              <label className="form-label" htmlFor="title">Vehicle Title *</label>
              <input
                type="text" id="title" name="title" className="form-input"
                placeholder="e.g., 2020 Toyota Camry SE"
                value={formData.title} onChange={handleChange} required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="price">Price ($) *</label>
                <input
                  type="number" id="price" name="price" className="form-input"
                  placeholder="25000" min="0"
                  value={formData.price} onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="kilometers">Kilometers *</label>
                <input
                  type="number" id="kilometers" name="kilometers" className="form-input"
                  placeholder="50000" min="0"
                  value={formData.kilometers} onChange={handleChange} required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="gearbox">Gearbox *</label>
                <select id="gearbox" name="gearbox" className="form-select" value={formData.gearbox} onChange={handleChange} required>
                  {GEARBOX_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="category">Category *</label>
                <select id="category" name="category" className="form-select" value={formData.category} onChange={handleChange} required>
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Description</label>
              <textarea
                id="description" name="description" className="form-textarea"
                placeholder="Describe your vehicle's features..."
                value={formData.description} onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Upload Images</label>
              <div className="image-upload-area">
                <input type="file" id="images" accept="image/*" multiple onChange={handleImageChange} className="image-input" />
                <label htmlFor="images" className="image-upload-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Click to upload photos (First image is main)</span>
                </label>
              </div>

              {imagePreviews.length > 0 && (
                <div className="image-previews">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="image-preview">
                      <img src={preview} alt="Preview" />
                      {index === 0 && <span className="main-badge">Main</span>}
                      <button type="button" className="image-remove" onClick={() => removeImage(index)}>×</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-lg submit-btn" disabled={loading}>
              {loading ? 'Creating Listing...' : 'Create Listing'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddVehicle;