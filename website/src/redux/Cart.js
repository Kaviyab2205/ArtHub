import React from 'react';
import { useSelector } from 'react-redux';
import './Cart.css'; // Optional: if you want to style cart items

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="text-center">🛒 Your cart is empty.</p>
      ) : (
        <div className="row g-4">
          {cartItems.map((item, idx) => (
            <div className="col-md-4 col-lg-3" key={idx}>
              <div className="card h-100">
                <img src={item.image} className="card-img-top" alt={item.name} />
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">This artwork is added to your cart.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
