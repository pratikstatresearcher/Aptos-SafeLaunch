 
import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const fullText = "Welcome to SafeLaunch";

  // Typing animation effect
  useEffect(() => {
    if (typingIndex < fullText.length) {
      const timer = setTimeout(() => {
        setTypingText(fullText.substring(0, typingIndex + 1));
        setTypingIndex(typingIndex + 1);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [typingIndex, fullText]);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="typing-animation">
            {typingText}
            <span className="cursor">|</span>
          </h1>
          <p className="hero-subtitle">
            The first decentralized platform on Aptos that ensures safe project launches with verifiable on-chain proof
          </p>
          <div className="hero-stats">
            <div className="stat">
              <h3>50+</h3>
              <p>Projects Secured</p>
            </div>
            <div className="stat">
              <h3>$2.5M+</h3>
              <p>Funds Protected</p>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <p>Success Rate</p>
            </div>
          </div>
          <button className="cta-button">Explore Projects</button>
        </div>
        <div className="hero-visual">
          <div className="visual-card">
            <div className="card-shine"></div>
            <div className="card-content">
              <h4>Project Verification</h4>
              <div className="verification-badge">
                <span className="badge-icon">✓</span>
                <span>Fully Verified</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <p>Funds secured: $250,000 / $500,000</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;