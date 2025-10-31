import React from 'react';
import './Cards.css';
import img1 from '../images/bamboo1.jpeg';
import img2 from '../images/nature1.jpeg';
import img3 from '../images/featured1.jpeg';
import img4 from '../images/cardwood.jpg';
import img5 from '../images/cardjewellery.jpg';
import img6 from '../images/cardcolorpottery.jpg';

const Cards = () => {
  return (
    <div className="cards-section">
      <div className="container py-5">
        <h2 className="text-center mb-4">Featured Crafts</h2>

        {/* Row 1 */}
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-card">
              <img src={img1} className="card-img-top" alt="Craft Image 1" />
              <div className="card-body text-center">
                <h5 className="card-title">Bamboo Lamp</h5>
                <p className="card-text">Eco-friendly, handcrafted bamboo table lamp.</p>
                
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-card">
              <img src={img2} className="card-img-top" alt="Craft Image 2" />
              <div className="card-body text-center">
                <h5 className="card-title">Nature Canvas</h5>
                <p className="card-text">Acrylic painting perfect for bedroom decor.</p>
               
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-card">
              <img src={img3} className="card-img-top" alt="Craft Image 3" />
              <div className="card-body text-center">
                <h5 className="card-title">Clay Pot Set</h5>
                <p className="card-text">Traditional clay pots set of 3 for kitchen use.</p>
                
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-card">
              <img src={img4} className="card-img-top" alt="Craft Image 4" />
              <div className="card-body text-center">
                <h5 className="card-title">Wooden Sculpture</h5>
                <p className="card-text">Intricately carved wood sculpture for your living space.</p>
                
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-card">
              <img src={img5} className="card-img-top" alt="Craft Image 5" />
              <div className="card-body text-center">
                <h5 className="card-title">Beaded Jewellery</h5>
                <p className="card-text">Handcrafted beaded necklace set inspired by tribal art.</p>
                
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-card">
              <img src={img6} className="card-img-top" alt="Craft Image 6" />
              <div className="card-body text-center">
                <h5 className="card-title">Colorful Pottery</h5>
                <p className="card-text">Hand-painted pottery pieces bringing color to your home.</p>
                
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cards;
