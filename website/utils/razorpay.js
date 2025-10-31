// src/utils/razorpay.js
const loadRazorpay = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const initiatePayment = async (orderData, navigate) => {
  const res = await loadRazorpay();
  if (!res) {
    alert('Razorpay SDK failed to load');
    return { success: false, error: 'SDK load failed' };
  }

  try {
    // optional: auth token if your create-order route requires it
    const token = localStorage.getItem('token'); // if you use auth; else remove Authorization header below

    const response = await fetch('http://localhost:6005/api/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
      },
      body: JSON.stringify({
        amount: orderData.amount, // in rupees (will be converted in backend)
        items: orderData.items,
        shippingAddress: orderData.shippingAddress
      }),
    });

    const order = await response.json();
    if (!order.success) {
      throw new Error(order.message || 'Failed to create order');
    }

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY_ID, // public key (test)
      amount: order.data.amount, // amount in paisa from backend
      currency: order.data.currency || 'INR',
      name: 'EyeZy Optics',
      description: 'Payment for your order',
      order_id: order.data.id, // razorpay order id
      prefill: {
        name: orderData.shippingAddress?.name || '',
        email: orderData.shippingAddress?.email || '',
        contact: orderData.shippingAddress?.phone || '',
      },
      notes: {
        shipping_address: JSON.stringify(orderData.shippingAddress || {}),
      },
      theme: { color: '#3399cc' },
      handler: async function (response) {
        // called when payment succeeds in checkout
        try {
          const verifyRes = await fetch('http://localhost:6005/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verificationResult = await verifyRes.json();
          if (verificationResult.success) {
            navigate('/payment-success', {
              state: {
                orderData: verificationResult.orderData,
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id
              }
            });
          } else {
            navigate('/payment-failure', { state: { error: verificationResult.message } });
          }
        } catch (err) {
          console.error('Payment verification failed', err);
          navigate('/payment-failure', { state: { error: 'Payment verification failed' } });
        }
      }
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();

    // optional: return a promise for payment failed event
    return new Promise((resolve) => {
      paymentObject.on('payment.failed', (response) => {
        resolve({ success: false, error: response.error.description });
      });
    });

  } catch (error) {
    console.error('Error initiating payment', error);
    return { success: false, error: error.message || 'Failed to create order' };
  }
};
