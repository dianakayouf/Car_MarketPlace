import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import VehicleCard from '../components/VehicleCard';
import './MyListings.css';

const API_URL = 'http://localhost:8000/api/vehicles';

function MyListings() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // State לניהול העריכה
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
  const fetchMyVehicles = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      const response = await axios.get('http://localhost:8000/api/vehicles/my-vehicles', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      setVehicles(response.data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load your vehicles.");
    } finally {
      // THIS MUST RUN NO MATTER WHAT
      setLoading(false);
    }
  };

  fetchMyVehicles();
}, []);

if (loading) return <div>Loading your awesome cars...</div>;
if (error) return <div>{error}</div>;

  const handleDelete = async (vehicleId) => {
  if (!window.confirm("Are you sure you want to delete this listing?")) return;

  try {
    const token = localStorage.getItem('token'); // GET TOKEN
    
    await axios.delete(`http://localhost:8000/api/vehicles/${vehicleId}`, {
      headers: {
        'Authorization': `Bearer ${token}` // ATTACH TOKEN
      }
    });

    setVehicles(vehicles.filter(v => v.id !== vehicleId));
    alert("Listing deleted successfully");
    
  } catch (err) {
    console.error("Delete error:", err.response);
    alert(err.response?.data?.detail || "Failed to delete listing");
  }
};

  // פתיחת מצב עריכה וטעינת הנתונים הקיימים
  const startEdit = (vehicle) => {
    setEditingId(vehicle.id);
    setEditData({ ...vehicle, newImage: null });
  };

  // שמירת השינויים בשרת
const saveEdit = async (id) => {
    try {
      const token = localStorage.getItem('token'); // 1. Get the token
      const formData = new FormData();
      
      // 2. Build the FormData (Mandatory for multipart/form-data)
      formData.append('title', editData.title);
      formData.append('price', editData.price);
      formData.append('kilometers', editData.kilometers);
      formData.append('description', editData.description || "");
      formData.append('gearbox', editData.gearbox);
      formData.append('category', editData.category);
      
      if (editData.newImage) {
        formData.append('image', editData.newImage); // Match backend key name 'image'
      }

      // 3. Send with Authorization Header
      const res = await axios.put(`${API_URL}/${id}`, formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      // 4. Update UI
      setVehicles(vehicles.map(v => v.id === id ? res.data : v));
      setEditingId(null); 
      alert("Vehicle updated!");
    } catch (err) {
      console.error("Update error:", err.response);
      alert(err.response?.data?.detail || "Update failed");
    }
  };

  if (loading) return <div className="page">Loading...</div>;

  return (
    <div className="my-listings-page page">
      <div className="container">
        <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h1 className="page-title">My Listings</h1>
          <Link to="/add-vehicle" className="btn btn-primary">Add New</Link>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="my-listings-grid grid grid-3">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="vehicle-card-wrapper" style={{ border: '1px solid #ddd', borderRadius: '12px', padding: '10px' }}>
              <VehicleCard vehicle={vehicle} />

              {editingId === vehicle.id ? (
                // טופס עריכה מלא
                <div className="edit-panel" style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <input type="text" value={editData.title} onChange={e => setEditData({...editData, title: e.target.value})} placeholder="Title" />
                  <input type="number" value={editData.price} onChange={e => setEditData({...editData, price: e.target.value})} placeholder="Price" />
                  <input type="number" value={editData.kilometers} onChange={e => setEditData({...editData, kilometers: e.target.value})} placeholder="Kilometers" />
                  <select value={editData.category} onChange={e => setEditData({...editData, category: e.target.value})}>
                    <option value="Sedan">Sedan</option>
                    <option value="Motorcycle">Motorcycle</option>
                    <option value="SUV">SUV</option>
                  </select>
                  <label>Change Image:</label>
                  <input type="file" onChange={e => setEditData({...editData, newImage: e.target.files[0]})} />
                  
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button onClick={() => saveEdit(vehicle.id)} style={{ flex: 1, backgroundColor: '#4CAF50', color: 'white' }}>Save</button>
                    <button onClick={() => setEditingId(null)} style={{ flex: 1, backgroundColor: '#ccc' }}>Cancel</button>
                  </div>
                </div>
              ) : (
                // כפתורי פעולה רגילים
                <div className="actions" style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button onClick={() => startEdit(vehicle)} style={{ backgroundColor: '#4CAF50', color: 'white', padding: '10px', borderRadius: '6px' }}>
                    Edit Vehicle
                  </button>
                  <button onClick={() => handleDelete(vehicle.id)} style={{ backgroundColor: '#ff4d4d', color: 'white', padding: '10px', borderRadius: '6px' }}>
                    Delete Listing
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyListings;