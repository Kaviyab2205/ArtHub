import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './HomeDecor.css';

import img1 from '../images/hd1.jpeg';
import img2 from '../images/hd2.jpeg';
import img3 from '../images/hd3.jpeg';
import img4 from '../images/hd4.jpeg';
import img5 from '../images/hd5.jpeg';
import img6 from '../images/hd6.jpeg';
import img7 from '../images/hd7.jpeg';
import img8 from '../images/hd8.jpeg';
import img9 from '../images/hd9.jpeg';
import img10 from '../images/hd10.jpeg';
import img11 from '../images/hd11.jpeg';
import img12 from '../images/hd12.jpeg';
import img13 from '../images/hd13.jpeg';
import img14 from '../images/hd14.jpeg';
import img15 from '../images/hd15.jpeg';
import img16 from '../images/hd16.jpeg';
import img17 from '../images/hd17.jpeg';
import img18 from '../images/hd18.jpeg';
import img19 from '../images/hd19.jpeg';
import img20 from '../images/hd20.jpeg';
import img21 from '../images/hd21.jpeg';
import img22 from '../images/hd22.jpeg';
import img23 from '../images/hd23.jpeg';
import img24 from '../images/hd24.jpeg';
import img25 from '../images/hd25.jpeg';

// ✅ Decor items with name and price
const decorItems = [
  { image: img1, name: 'Wall Art 1', price: 349 },
  { image: img2, name: 'Metal Frame Decor', price: 499 },
  { image: img3, name: 'Boho Hanging', price: 299 },
  { image: img4, name: 'Minimalist Sculpture', price: 599 },
  { image: img5, name: 'Table Showpiece', price: 459 },
  { image: img6, name: 'Plant Holder', price: 349 },
  { image: img7, name: 'Wooden Panel', price: 529 },
  { image: img8, name: 'Rustic Clock', price: 649 },
  { image: img9, name: 'Fabric Wall Decor', price: 289 },
  { image: img10, name: 'Handcrafted Mirror', price: 699 },
  { image: img11, name: 'Woven Basket', price: 379 },
  { image: img12, name: 'Clay Wall Plate', price: 319 },
  { image: img13, name: 'Ceramic Vase', price: 429 },
  { image: img14, name: 'Metal Lamp Frame', price: 559 },
  { image: img15, name: 'LED Wall Strip', price: 219 },
  { image: img16, name: 'DIY Hanging Light', price: 489 },
  { image: img17, name: 'Colorful Frame Set', price: 599 },
  { image: img18, name: 'Zen Stones', price: 239 },
  { image: img19, name: 'Rope Frame Art', price: 349 },
  { image: img20, name: 'Glass Terrarium', price: 429 },
  { image: img21, name: 'Mirror Set', price: 749 },
  { image: img22, name: 'Shelf Decor Set', price: 479 },
  { image: img23, name: 'Wall Grid Decor', price: 399 },
  { image: img24, name: 'Floating Candle Holder', price: 389 },
  { image: img25, name: 'Antique Frame', price: 659 },
];

const HomeDecor = () => {
  const dispatch = useDispatch();

  const handleAddToCart = (item, index) => {
    const product = {
      id: `decor-${index}`,
      name: item.name,
      image: item.image,
      price: item.price,
    };
    dispatch(addToCart(product));
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="decor-container py-5">
      <h2 className="text-center mb-5">Elegant Home Decor Collection</h2>
      <div className="row g-4 px-4">
        {decorItems.map((item, idx) => (
          <div className="col-md-4 col-lg-3" key={idx}>
            <div className="card decor-card h-100 shadow-sm">
              <img src={item.image} className="card-img-top" alt={item.name} />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text">Perfect for modern interiors.</p>
                  <p className="text-success fw-bold">₹{item.price}</p>
                </div>
                <button
                  className="btn btn-outline-primary mt-2"
                  onClick={() => handleAddToCart(item, idx)}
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

export default HomeDecor;
