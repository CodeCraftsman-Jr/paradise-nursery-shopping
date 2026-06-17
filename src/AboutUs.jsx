import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-us-container">
      <h2 className="about-us-title">About Paradise Nursery</h2>
      <p className="about-us-description">
        Welcome to Paradise Nursery, where green dreams come to life! Our mission is to bridge the gap between people and nature by offering a curated selection of premium houseplants. We believe that incorporating plants into your living space not only enhances aesthetic appeal but also promotes wellness, air quality, and mental clarity.
      </p>
      <p className="about-us-mission">
        Our dedicated horticulturists handpick every specimen to ensure you receive healthy, vibrant, and resilient plants. Whether you are a seasoned plant collector or beginning your journey as a plant parent, we provide the resources, guidance, and high-quality flora you need to succeed.
      </p>
      <div className="about-us-features">
        <div className="feature-card">
          <h3>🌿 Premium Quality</h3>
          <p>Hand-selected plants nurtured in optimal nursery conditions.</p>
        </div>
        <div className="feature-card">
          <h3>🚚 Safe Shipping</h3>
          <p>Secure, specialized packaging to deliver plants safely to your door.</p>
        </div>
        <div className="feature-card">
          <h3>💚 Lifetime Support</h3>
          <p>Expert care guides and tips to keep your green companions thriving.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
