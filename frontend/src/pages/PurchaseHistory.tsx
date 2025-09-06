import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

interface PurchaseItem {
  id: number;
  quantity: number;
  price: number;
  product: {
    id: number;
    title: string;
    image_url: string;
    category: string;
  };
}

interface Purchase {
  id: number;
  total_amount: number;
  status: string;
  created_at: string;
  items: PurchaseItem[];
}

const PurchaseHistory: React.FC = () => {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPurchaseHistory();
  }, []);

  const fetchPurchaseHistory = async () => {
    try {
      const response = await api.get('/purchases/');
      setPurchases(response.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch purchase history');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading purchase history...</div></div>;
  }

  return (
    <div className="container">
      <div style={{ marginTop: '40px' }}>
        <h1>Purchase History</h1>

        {error && <div className="error">{error}</div>}

        {purchases.length === 0 ? (
          <div className="text-center">
            <p>You haven't made any purchases yet.</p>
            <a href="/" className="btn btn-primary mt-20">
              Start Shopping
            </a>
          </div>
        ) : (
          <div>
            {purchases.map((purchase) => (
              <div key={purchase.id} className="purchase-item">
                <div className="purchase-header">
                  <div>
                    <h3>Order #{purchase.id}</h3>
                    <div className="purchase-date">
                      {formatDate(purchase.created_at)}
                    </div>
                  </div>
                  <div className="purchase-total">
                    ${purchase.total_amount.toFixed(2)}
                  </div>
                </div>

                <div className="purchase-items">
                  {purchase.items.map((item) => (
                    <div key={item.id} className="purchase-item-detail">
                      <img
                        src={item.product.image_url || 'https://via.placeholder.com/60x60?text=Product+Image'}
                        alt={item.product.title}
                        className="purchase-item-image"
                      />
                      <div className="purchase-item-info">
                        <div className="purchase-item-title">{item.product.title}</div>
                        <div className="purchase-item-meta">
                          Category: {item.product.category} | 
                          Quantity: {item.quantity} | 
                          Price: ${item.price.toFixed(2)} each
                        </div>
                      </div>
                      <div style={{ fontWeight: 'bold', color: '#2e7d32' }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ 
                  marginTop: '15px', 
                  padding: '10px', 
                  background: '#f8f9fa', 
                  borderRadius: '5px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ 
                    color: purchase.status === 'completed' ? '#2e7d32' : '#6c757d',
                    fontWeight: 'bold'
                  }}>
                    Status: {purchase.status.charAt(0).toUpperCase() + purchase.status.slice(1)}
                  </span>
                  <span style={{ fontWeight: 'bold' }}>
                    Total: ${purchase.total_amount.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PurchaseHistory;