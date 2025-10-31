import React from 'react';
import './App.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './component/Header';
import Navigation from './pages/Navigation';
import Carousel from './pages/Carousel';
import Cards from './pages/Cards';
import Categories from './pages/Catogories'; 
import Footer from './component/Footer';


import Signup from './pages/Signup';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Premium from './pages/Premium';

import Painting from './pages/Painting';
import HomeDecor from './pages/HomeDecor';
import ClayProducts from './pages/ClayProducts';
import DecorLamps from './pages/DecorLamps';
import PaymentSuccess from './pages/PaymentSuccess';


import Cart from './pages/Cart'; // ✅ NEW: Import Cart component

const Home = () => (
  <>
    <Carousel />
    <Cards />
    <Categories />
  </>
);

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Navigation />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/premium" element={<Premium />} />
          <Route path="/paintings" element={<Painting />} />
          <Route path="/homedecor" element={<HomeDecor />} /> 
          <Route path="/clayproducts" element={<ClayProducts />} />
          <Route path="/decorlamps" element={<DecorLamps />} />
          <Route path="/cart" element={<Cart />} /> {/* ✅ NEW: Cart Route */}
          <Route path="/payment-success" element={<PaymentSuccess />} />

        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
