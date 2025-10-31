import React from 'react';
import { Link } from 'react-router-dom';
import './Catogories.css';

import paintingsImg from '../images/p7.jpeg';
import homeDecorImg from '../images/hd24.jpeg';
import clayProductsImg from '../images/c15.jpeg';
import decorLampsImg from '../images/l11.jpeg';

const categoryData = [
  {
    name: 'Paintings',
    description: 'Explore a variety of beautiful paintings that add life and color to your home. From abstract to modern styles, find your perfect match.',
    image: paintingsImg,
    link: '/paintings'
  },
  {
    name: 'Home Decor',
    description: 'Stylish and functional home decor items to enhance the beauty of your living space. From vases to wall art, we have it all.',
    image: homeDecorImg,
    link: '/homedecor'
  },
  {
    name: 'Clay Products',
    description: 'Handcrafted clay products that bring a traditional touch to your home. Pots, mugs, and decorative pieces made with love.',
    image: clayProductsImg,
    link: '/clayproducts'
  },
  {
    name: 'Decor Lamps',
    description: 'Unique decorative lamps that illuminate your home with style. Perfect combination of functionality and aesthetic appeal.',
    image: decorLampsImg,
    link: '/decorlamps'
  },
];

const Categories = () => {
  return (
    <section className="categories-section">
      <div className="container">
        <h2 className="text-center mb-5">Categories</h2>
        {categoryData.map((cat, index) => (
          <div
            key={index}
            className={`category-item ${index % 2 !== 0 ? 'reverse' : ''}`}
          >
            <div className="category-image">
              <Link to={cat.link}>
                <img src={cat.image} alt={cat.name} />
              </Link>
            </div>
            <div className="category-info">
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
              <Link to={cat.link} className="btn btn-primary mt-3">
                Explore {cat.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;

