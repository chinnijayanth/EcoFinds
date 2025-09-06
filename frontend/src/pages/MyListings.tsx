import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  is_available: boolean;
  created_at: string;
}

const MyListings: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyProducts();
  }, []);

  const fetchMyProducts = async () => {
    try {
      const response = await api.get('/products/user/my-products');
      setProducts(response.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId: number) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await api.delete(`/products/${productId}`);
      setProducts(products.filter(p => p.id !== productId));
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to delete product');
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading your products...</div></div>;
  }

  return (
    <div className="container">
      <div style={{ marginTop: '40px' }}>
        <div className="flex flex-between mb-20">
          <h1>My Product Listings</h1>
          <Link to="/add-product" className="btn btn-primary">
            + Add New Product
          </Link>
        </div>

        {error && <div className="error">{error}</div>}

        {products.length === 0 ? (
          <div className="text-center">
            <p>You haven't listed any products yet.</p>
            <Link to="/add-product" className="btn btn-primary mt-20">
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <img
                  src={product.image_url || 'https://via.placeholder.com/300x200?text=Product+Image'}
                  alt={product.title}
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-price">${product.price}</div>
                  <div className="product-category">{product.category}</div>
                  
                  <div style={{ marginTop: '15px' }}>
                    <span style={{ 
                      color: product.is_available ? '#2e7d32' : '#dc3545',
                      fontWeight: 'bold'
                    }}>
                      {product.is_available ? 'Available' : 'Sold'}
                    </span>
                  </div>

                  <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                    <Link 
                      to={`/product/${product.id}`}
                      className="btn btn-secondary"
                      style={{ flex: 1, textAlign: 'center' }}
                    >
                      View
                    </Link>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="btn btn-danger"
                      style={{ flex: 1 }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListings;