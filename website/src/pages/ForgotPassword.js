import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword })
      });

      const data = await response.json();
      if (response.ok) {
        alert('Password reset successful!');
        navigate('/login');
      } else {
        alert(data.message || 'Reset failed');
      }
    } catch (err) {
      alert('Server error. Please try again later.');
    }
  };

  return (
    <form onSubmit={handleReset}>
      <h2>Reset Password</h2>
      <input type="email" placeholder="Registered Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input type="password" placeholder="New Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} required />
      <button type="submit">Update Password</button>
    </form>
  );
};

export default ForgotPassword;


