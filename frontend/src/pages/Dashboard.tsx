import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';

interface User {
  id: number;
  email: string;
  username: string;
  full_name?: string;
  phone?: string;
  address?: string;
  created_at: string;
}

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [userData, setUserData] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    full_name: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      setUserData(user);
      setFormData({
        email: user.email,
        username: user.username,
        full_name: user.full_name || '',
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await api.put('/auth/me', formData);
      setUserData(response.data);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (userData) {
      setFormData({
        email: userData.email,
        username: userData.username,
        full_name: userData.full_name || '',
        phone: userData.phone || '',
        address: userData.address || ''
      });
    }
    setIsEditing(false);
    setError('');
    setSuccess('');
  };

  if (!userData) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="container">
      <div style={{ marginTop: '40px' }}>
        <h1>Dashboard</h1>
        
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <div className="dashboard-grid">
          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-avatar">
              {userData.username.charAt(0).toUpperCase()}
            </div>
            
            {!isEditing ? (
              <div>
                <h2>{userData.full_name || userData.username}</h2>
                <p style={{ color: '#666', marginBottom: '20px' }}>@{userData.username}</p>
                
                <div style={{ marginBottom: '15px' }}>
                  <strong>Email:</strong> {userData.email}
                </div>
                
                {userData.phone && (
                  <div style={{ marginBottom: '15px' }}>
                    <strong>Phone:</strong> {userData.phone}
                  </div>
                )}
                
                {userData.address && (
                  <div style={{ marginBottom: '20px' }}>
                    <strong>Address:</strong> {userData.address}
                  </div>
                )}
                
                <button 
                  onClick={() => setIsEditing(true)}
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  Edit Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2>Edit Profile</h2>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="username">Username</label>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="full_name">Full Name</label>
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="address">Address</label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                  />
                </div>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                    style={{ flex: 1 }}
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button 
                    type="button" 
                    onClick={handleCancel}
                    className="btn btn-secondary"
                    style={{ flex: 1 }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Stats and Quick Actions */}
          <div>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">0</div>
                <div className="stat-label">Products Listed</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">0</div>
                <div className="stat-label">Items Sold</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">0</div>
                <div className="stat-label">Items Purchased</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">0</div>
                <div className="stat-label">Total Spent</div>
              </div>
            </div>

            <div className="card" style={{ marginTop: '30px' }}>
              <h3>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                <a href="/add-product" className="btn btn-primary">
                  Add New Product
                </a>
                <a href="/my-listings" className="btn btn-secondary">
                  View My Listings
                </a>
                <a href="/cart" className="btn btn-secondary">
                  View Cart
                </a>
                <a href="/purchase-history" className="btn btn-secondary">
                  Purchase History
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;