import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './DecorLamps.css'; // Optional: Use separate file if preferred

// Import 20 lamp product images
import lamp1 from '../images/l1.jpeg';
import lamp2 from '../images/l2.jpeg';
import lamp3 from '../images/l3.jpeg';
import lamp4 from '../images/l4.jpeg';
import lamp5 from '../images/l5.jpeg';
import lamp6 from '../images/l6.jpeg';
import lamp7 from '../images/l7.jpeg';
import lamp8 from '../images/l8.jpeg';
import lamp9 from '../images/l9.jpeg';
import lamp10 from '../images/l10.jpeg';
import lamp11 from '../images/l11.jpeg';
import lamp12 from '../images/l12.jpeg';
import lamp13 from '../images/l13.jpeg';
import lamp14 from '../images/l14.jpeg';
import lamp15 from '../images/l15.jpeg';
import lamp16 from '../images/lamp16.jpeg';
import lamp17 from '../images/lamp17.jpeg';
import lamp18 from '../images/lamp18.jpeg';
import lamp19 from '../images/lamp19.jpeg';
import lamp20 from '../images/lamp20.jpeg';

const lampProducts = [
  { image: lamp1, name: 'Table Lamp 1', price: 499 },
  { image: lamp2, name: 'Wooden Lamp', price: 549 },
  { image: lamp3, name: 'Mini Night Lamp', price: 399 },
  { image: lamp4, name: 'Glass Dome Lamp', price: 599 },
  { image: lamp5, name: 'Rustic Lamp', price: 649 },
  { image: lamp6, name: 'Copper Glow Lamp', price: 699 },
  { image: lamp7, name: 'Handpainted Lamp', price: 479 },
  { image: lamp8, name: 'Wall Lamp 1', price: 539 },
  { image: lamp9, name: 'Hanging Lamp 1', price: 620 },
  { image: lamp10, name: 'LED Decor Lamp', price: 389 },
  { image: lamp11, name: 'Terracotta Lamp', price: 699 },
  { image: lamp12, name: 'Floor Lamp', price: 899 },
  { image: lamp13, name: 'Vintage Lamp', price: 579 },
  { image: lamp14, name: 'Garden Lamp', price: 489 },
  { image: lamp15, name: 'Ceramic Lamp', price: 449 },
  { image: lamp16, name: 'Wall Hanging Lamp', price: 519 },
  { image: lamp17, name: 'Festive Lamp', price: 569 },
  { image: lamp18, name: 'Lamp with Shade', price: 619 },
  { image: lamp19, name: 'Golden Lamp', price: 749 },
  { image: lamp20, name: 'Antique Lamp', price: 799 },
];

const DecorLamps = () => {
  const dispatch = useDispatch();

  const handleAddToCart = (product, index) => {
    const item = {
      id: `lamp-${index}`,
      name: product.name,
      image: product.image,
      price: product.price,
    };
    dispatch(addToCart(item));
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">Decorative Lamps</h2>
      <div className="row g-4">
        {lampProducts.map((product, idx) => (
          <div className="col-md-4 col-lg-3" key={idx}>
            <div className="card h-100 shadow-sm">
              <img src={product.image} className="card-img-top" alt={product.name} />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">Stylish lamp to elevate your space.</p>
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

export default DecorLamps;
