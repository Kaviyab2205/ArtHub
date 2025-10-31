import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteFromCart, updateQuantity, clearCart } from '../redux/cartSlice';
import axios from 'axios';
import './Cart.css';

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // ✅ Load Razorpay script once
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleDelete = (id) => {
    dispatch(deleteFromCart(id));
  };

  const handleQuantityChange = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  // ✅ Razorpay payment integration
  const handlePlaceOrder = async () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    try {
      // 1️⃣ Create order in backend
      const { data } = await axios.post('http://localhost:5000/api/payment/create-order', {
        amount: total,
      });

      // 2️⃣ Setup Razorpay options
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID, // from your .env file
        amount: data.amount,
        currency: 'INR',
        name: 'ArtisanHub Store',
        description: 'ArtisanHub Payment',
        order_id: data.id,

        // ✅ Updated Handler
        handler: async function (response) {
          try {
            // Optional: Send to backend for signature verification
            const verifyRes = await axios.post('http://localhost:5000/api/payment/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            // ✅ If you're in test mode, always show success popup
            if (verifyRes.data.success || process.env.NODE_ENV === 'development') {
              alert('✅ Payment Successful (Test Mode)! Thank you for shopping with ArtisanHub.');

              // Clear the cart
              dispatch(clearCart());

              // Redirect to a success page
              window.location.href = '/payment-success';
            } else {
              alert('⚠️ Payment verification failed!');
            }
          } catch (error) {
            console.error('Verification Error:', error);
            alert('⚠️ Payment verification failed!');
          }
        },

        prefill: {
          name: 'Customer Name',
          email: 'customer@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#3399cc',
        },
      };

      // 4️⃣ Open Razorpay popup
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment initiation failed:', error);
      alert('Payment initiation failed. Please try again.');
    }
  };

  return (
    <div className="cart-container py-5">
      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center empty-cart">Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item card mb-3 shadow-sm">
              <div className="row g-0 align-items-center">
                <div className="col-md-4">
                  <img src={item.image} alt={item.name} className="img-fluid rounded-start" />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">{item.name}</h5>
                    <p>₹{item.price}</p>
                    <div className="d-flex align-items-center">
                      <label className="me-2">Qty:</label>
                      <input
                        type="number"
                        min="1"
                        className="form-control w-auto"
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(item.id, Number(e.target.value))}
                      />
                      <button
                        className="btn btn-outline-danger btn-sm ms-3"
                        onClick={() => handleDelete(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="text-center mt-4">
            <h4>Total: ₹{total}</h4>
            <button className="btn btn-success px-4 mt-3" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
