import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Navbar } from './ProductList';

function CartItem({ onContinueShopping, onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemTotal = (item) => item.cost * item.quantity;
  const totalAmount = items.reduce((sum, item) => sum + itemTotal(item), 0);

  const handleIncrement = (item) =>
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name)); // going below 1 removes the plant
    }
  };

  const handleCheckout = () => alert('Coming Soon');

  return (
    <div>
      <Navbar onNavigate={onNavigate} />
      <main className="cart-container">
        <h2 className="cart-heading">Your Cart</h2>
        <p className="cart-summary">Total plants: <strong>{totalQuantity}</strong></p>
        <p className="cart-summary">Total cost: <strong>${totalAmount}</strong></p>

        {items.length === 0 && <p className="cart-empty">Your cart is empty. Pick a few plants to get started.</p>}

        {items.map((item) => (
          <div className="cart-item" key={item.name}>
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-cost">Unit price: ${item.cost}</p>
              <div className="cart-item-quantity">
                <button onClick={() => handleDecrement(item)} aria-label={`Decrease ${item.name}`}>−</button>
                <span className="cart-item-quantity-value">{item.quantity}</span>
                <button onClick={() => handleIncrement(item)} aria-label={`Increase ${item.name}`}>+</button>
              </div>
              <p className="cart-item-total">Subtotal: ${itemTotal(item)}</p>
            </div>
            <button className="cart-item-delete" onClick={() => dispatch(removeItem(item.name))}>
              Delete
            </button>
          </div>
        ))}

        <div className="cart-actions">
          <button className="continue-button" onClick={onContinueShopping}>Continue Shopping</button>
          <button className="checkout-button" onClick={handleCheckout}>Checkout</button>
        </div>
      </main>
    </div>
  );
}

export default CartItem;
