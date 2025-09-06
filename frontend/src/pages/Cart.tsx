import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

interface CartItem {
  id: number;
  quantity: number;
  product: {
    id: number;
    title: string;
    price: number;
    image_url: string;
    category: string;
  };
}

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState<number | null>(null);

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const response = await api.get('/cart/');
      setCartItems(response.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch cart items');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (cartItemId: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(cartItemId);
      return;
    }

    try {
      setUpdating(cartItemId);
      await api.put(`/cart/${cartItemId}`, null, {
        params: { quantity: newQuantity }
      });
      
      setCartItems(cartItems.map(item => 
        item.id === cartItemId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to update quantity');
    } finally {
      setUpdating(null);
    }
  };

  const removeFromCart = async (cartItemId: number) => {
    if (!window.confirm('Remove this item from cart?')) {
      return;
    }

    try {
      await api.delete(`/cart/${cartItemId}`);
      setCartItems(cartItems.filter(item => item.id !== cartItemId));
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to remove item');
    }
  };

  const clearCart = async () => {
    if (!window.confirm('Clear all items from cart?')) {
      return;
    }

    try {
      await api.delete('/cart/');
      setCartItems([]);
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to clear cart');
    }
  };

  const checkout = async () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty');
      return;
    }

    if (!window.confirm('Proceed to checkout? This will purchase all items in your cart.')) {
      return;
    }

    try {
      await api.post('/purchases/');
      alert('Purchase completed successfully!');
      setCartItems([]);
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Checkout failed');
    }
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  if (loading) {
    return <div className="container"><div className="loading">Loading cart...</div></div>;
  }

  return (
    <div className="container">
      <div style={{ marginTop: '40px' }}>
        <div className="flex flex-between mb-20">
          <h1>Shopping Cart</h1>
          {cartItems.length > 0 && (
            <button onClick={clearCart} className="btn btn-danger">
              Clear Cart
            </button>
          )}
        </div>

        {error && <div className="error">{error}</div>}

        {cartItems.length === 0 ? (
          <div className="text-center">
            <p>Your cart is empty.</p>
            <Link to="/" className="btn btn-primary mt-20">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div>
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.product.image_url || 'https://via.placeholder.com/100x100?text=Product+Image'}
                    alt={item.product.title}
                    className="cart-item-image"
                  />
                  
                  <div className="cart-item-info">
                    <h3 className="cart-item-title">{item.product.title}</h3>
                    <div className="cart-item-price">${item.product.price}</div>
                    <div style={{ color: '#666', fontSize: '14px' }}>
                      Category: {item.product.category}
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="quantity-btn"
                        disabled={updating === item.id}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                        className="quantity-input"
                        min="1"
                        disabled={updating === item.id}
                      />
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="quantity-btn"
                        disabled={updating === item.id}
                      >
                        +
                      </button>
                    </div>
                    
                    <div style={{ textAlign: 'center', fontWeight: 'bold', color: '#2e7d32' }}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="btn btn-danger"
                      style={{ fontSize: '14px', padding: '5px 10px' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="cart-total">
                Total: ${totalAmount.toFixed(2)}
              </div>
              <button
                onClick={checkout}
                className="btn btn-primary"
                style={{ width: '100%', padding: '15px', fontSize: '18px' }}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;