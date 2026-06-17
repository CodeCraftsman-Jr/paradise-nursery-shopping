import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from './CartSlice';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total cart amount
  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.cost * item.quantity), 0);
  };

  // Calculate total cost for a specific plant in the cart
  const calculateTotalCost = (item) => {
    return item.cost * item.quantity;
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.id));
    }
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleCheckout = () => {
    alert('Checkout functionality is coming soon! Thank you for shopping with Paradise Nursery.');
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Shopping Cart</h2>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button className="continue-shopping-btn" onClick={onContinueShopping}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-content">
          <h3 className="total-cart-amount">Total Cart Amount: ${calculateTotalAmount()}</h3>
          
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item-card">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <p className="cart-item-cost">Unit Price: ${item.cost}</p>
                  <p className="cart-item-subtotal">Subtotal: ${calculateTotalCost(item)}</p>
                  
                  <div className="quantity-controls">
                    <button className="qty-btn" onClick={() => handleDecrement(item)}>-</button>
                    <span className="qty-display">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => handleIncrement(item)}>+</button>
                  </div>
                  
                  <button className="delete-btn" onClick={() => handleRemove(item.id)}>
                    Remove Item
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <button className="continue-shopping-btn" onClick={onContinueShopping}>
              Continue Shopping
            </button>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout (Coming Soon)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
