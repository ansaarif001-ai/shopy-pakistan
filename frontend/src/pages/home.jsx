import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section - Restored to your original style */}
      <div className="hero-banner">
        <div className="offers-card">
          <div className="offers-info">
            <h3>Deals and offers</h3>
            <p>Hygiene equipments</p>
            <div className="countdown">
              <div className="time-box"><span>04</span>Days</div>
              <div className="time-box"><span>13</span>Hour</div>
              <div className="time-box"><span>34</span>Min</div>
              <div className="time-box"><span>56</span>Sec</div>
            </div>
          </div>
        </div>

        <div className="hero-text">
          <h3>Latest trending</h3>
          <h1>Electronic items</h1>
          <button className="btn-learn" onClick={() => navigate('/cart')}>Shop Now</button>
        </div>

        <div className="hero-image">
          <img src="https://via.placeholder.com/400x300" alt="Headphones" />
        </div>
      </div>

      {/* Recommended Section to add scroll depth */}
      <div className="offers-section" style={{padding: '20px'}}>
        <h3>Recommended for you</h3>
        <div className="product-grid" style={{display: 'flex', gap: '20px', marginTop: '20px'}}>
             {/* Example product card */}
             <div className="product-card" style={{border: '1px solid #ddd', padding: '15px', borderRadius: '8px'}}>
                <img src="https://via.placeholder.com/150" alt="Product" />
                
                <h4>Premium Item</h4>
                <button onClick={() => navigate('/cart')}>Add to Cart</button>
           
             </div>
        </div>
      </div>
    </div>
  );
};

export default Home;