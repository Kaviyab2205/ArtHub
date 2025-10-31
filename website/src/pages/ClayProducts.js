import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './ClayProducts.css'; // Or a separate CSS if needed

// Import clay images
import clay1 from '../images/c1.jpeg';
import clay2 from '../images/c2.jpeg';
import clay3 from '../images/c3.jpeg';
import clay4 from '../images/c4.jpeg';
import clay5 from '../images/c5.jpeg';
import clay6 from '../images/c6.jpeg';
import clay7 from '../images/c7.jpeg';
import clay8 from '../images/c8.jpeg';
import clay9 from '../images/c9.jpeg';
import clay10 from '../images/c10.jpeg';
import clay11 from '../images/c11.jpeg';
import clay12 from '../images/c12.jpeg';
import clay13 from '../images/c13.jpeg';
import clay14 from '../images/c14.jpeg';
import clay15 from '../images/c15.jpeg';
import clay16 from '../images/c16.jpeg';
import clay17 from '../images/c17.jpeg';
import clay18 from '../images/c18.jpeg';
import clay19 from '../images/c19.jpeg';
import clay20 from '../images/c20.jpeg';

const clayProducts = [
  { image: clay1, name: 'Clay Pot 1', price: 199 },
  { image: clay2, name: 'Clay Pot 2', price: 149 },
  { image: clay3, name: 'Clay Lamp 1', price: 249 },
  { image: clay4, name: 'Clay Statue 1', price: 299 },
  { image: clay5, name: 'Clay Mug 1', price: 179 },
  { image: clay6, name: 'Decorative Clay 1', price: 220 },
  { image: clay7, name: 'Traditional Pot', price: 259 },
  { image: clay8, name: 'Handmade Pot 1', price: 269 },
  { image: clay9, name: 'Terracotta Vase', price: 310 },
  { image: clay10, name: 'Clay Planter', price: 189 },
  { image: clay11, name: 'Clay Lamp 2', price: 199 },
  { image: clay12, name: 'Painted Clay Pot', price: 279 },
  { image: clay13, name: 'Clay Wall Art', price: 329 },
  { image: clay14, name: 'Clay Bird House', price: 199 },
  { image: clay15, name: 'Mini Clay Pot', price: 99 },
  { image: clay16, name: 'Sculpted Vase', price: 339 },
  { image: clay17, name: 'Clay Jar', price: 259 },
  { image: clay18, name: 'Folk Clay Art', price: 289 },
  { image: clay19, name: 'Colorful Pot', price: 239 },
  { image: clay20, name: 'Handmade Bowl', price: 149 },
];

const ClayProducts = () => {
  const dispatch = useDispatch();

  const handleAddToCart = (product, index) => {
    const item = {
      id: `clay-${index}`,
      name: product.name,
      image: product.image,
      price: product.price,
    };
    dispatch(addToCart(item));
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">Traditional Clay Products</h2>
      <div className="row g-4">
        {clayProducts.map((product, idx) => (
          <div className="col-md-4 col-lg-3" key={idx}>
            <div className="card h-100 shadow-sm clay-card">
              <img src={product.image} className="card-img-top" alt={product.name} />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">Artisan-crafted clay item for your space.</p>
                  <p className="text-success fw-bold">₹{product.price}</p>
                </div>
                <button
                  className="btn btn-outline-primary mt-2"
                  onClick={() => handleAddToCart(product, idx)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClayProducts;
