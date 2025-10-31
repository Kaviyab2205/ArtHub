// src/pages/Painting.js (or component/Painting.js if that's your path)
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './Painting.css';

// ✅ Import all 20 paintings
import painting1 from '../images/paintingsabstractemotions.jpeg';
import painting2 from '../images/paintingssunset.jpeg';
import painting3 from '../images/paintingsoceanbreeze.jpg';
import painting4 from '../images/paintingsforestpath.jpeg';
import painting5 from '../images/craft11.webp';
import painting6 from '../images/nature1.jpeg';
import painting7 from '../images/p7.jpeg';
import painting8 from '../images/p8.jpeg';
import painting9 from '../images/p9.jpeg';
import painting10 from '../images/p10.jpeg';
import painting11 from '../images/p11.jpeg';
import painting12 from '../images/p12.jpeg';
import painting13 from '../images/p13.jpeg';
import painting14 from '../images/p14.jpeg';
import painting15 from '../images/p15.jpeg';
import painting16 from '../images/p16.jpg';
import painting17 from '../images/p17.jpeg';
import painting18 from '../images/p18.jpeg';
import painting19 from '../images/p19.jpeg';
import painting20 from '../images/p20.jpeg'; // ✅ THIS FIXES THE ERROR

const Painting = () => {
  const dispatch = useDispatch();

  const paintingImages = [
    painting1, painting2, painting3, painting4, painting5,
    painting6, painting7, painting8, painting9, painting10,
    painting11, painting12, painting13, painting14, painting15,
    painting16, painting17, painting18, painting19, painting20,
  ];

  const handleAddToCart = (img, index) => {
    const item = {
      id: index,
      name: `Painting ${index + 1}`,
      image: img,
    };
    dispatch(addToCart(item));
    alert(`${item.name} added to cart!`);
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-5">Beautiful Hand-Painted Artworks</h2>
      <div className="row g-4">
        {paintingImages.map((img, idx) => (
          <div className="col-md-4 col-lg-3" key={idx}>
            <div className="card h-100">
              <img src={img} className="card-img-top" alt={`Painting ${idx + 1}`} />
              <div className="card-body">
                <h5 className="card-title">Painting {idx + 1}</h5>
                <p className="card-text">Artwork details go here.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => handleAddToCart(img, idx)}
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

export default Painting;
