import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  is_available: boolean;
  seller: {
    id: number;
    username: string;
    email: string;
  };
  created_at: string;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Product not found');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!product) return;

    try {
      setAddingToCart(true);
      await api.post('/cart/', {
        product_id: product.id,
        quantity: 1
      });
      alert('Added to cart!');
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to add to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  if (error || !product) {
    return (
      <div className="container">
        <div className="error">{error || 'Product not found'}</div>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Back to Home
        </button>
      </div>
    );
  }

  const isOwner = user && user.id === product.seller.id;

  return (
    <div className="container">
      <div style={{ marginTop: '40px' }}>
        <button onClick={() => navigate(-1)} className="btn btn-secondary mb-20">
          ← Back
        </button>

        <div className="grid grid-2 gap-20">
          <div>
            <img
              src={product.image_url || 'https://via.placeholder.com/400x300?text=Product+Image'}
              alt={product.title}
              style={{ width: '100%', borderRadius: '8px' }}
            />
          </div>

          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>{product.title}</h1>
            
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2e7d32', marginBottom: '20px' }}>
              ${product.price}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <span className="product-category">{product.category}</span>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <h3>Description</h3>
              <p style={{ marginTop: '10px', lineHeight: '1.6' }}>
                {product.description || 'No description provided.'}
              </p>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <h3>Seller Information</h3>
              <p style={{ marginTop: '10px' }}>
                <strong>Username:</strong> {product.seller.username}
              </p>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <h3>Availability</h3>
              <p style={{ marginTop: '10px', color: product.is_available ? '#2e7d32' : '#dc3545' }}>
                {product.is_available ? '✅ Available' : '❌ Sold'}
              </p>
            </div>

            {!isOwner && product.is_available && (
              <button
                onClick={addToCart}
                disabled={addingToCart}
                className="btn btn-primary"
                style={{ padding: '15px 30px', fontSize: '18px' }}
              >
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
            )}

            {isOwner && (
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => navigate(`/edit-product/${product.id}`)}
                  className="btn btn-secondary"
                >
                  Edit Product
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this product?')) {
                      // Handle delete
                    }
                  }}
                  className="btn btn-danger"
                >
                  Delete Product
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;