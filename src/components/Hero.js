import React from 'react'
import { Link } from "react-router-dom"
import "./Hero.css";
import photo from "../assests/unnamed.png"
export const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-content">
        <div className="tagline">
          <p>Empowering Futures</p>
          <span>Get Started</span>
          <h1>Grow more. Grow Fast.</h1>
          <p className="sub-text">
           Power-packed with everything you need. Effortless Investing...
          </p>
          <div className="cta-buttons">
            <Link to="/stockList" className="btn primary">Get Started</Link>
            <Link to="/learn-more" className="btn secondary">Learn More</Link>
          </div>
        </div>

        <div className="hero-image">
          <img src={photo} alt="Hero Illustration" />
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>🚀 Fast</h3>
          <p>Fast order excution.<br/> Never miss the opportunity</p>
        </div>
        <div className="feature-card">
          <h3>🔒 Secure</h3>
          <p>Simple for biggners. <br/> Secure and Detailed enough for experts</p>
        </div>
        <div className="feature-card">
          <h3>💡Advanced</h3>
          <p>Advanced Charts for best desicions</p>
        </div>
      </div>
    </div>
  )
}
