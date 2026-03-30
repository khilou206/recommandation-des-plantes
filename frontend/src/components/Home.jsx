import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css'; // <--- Darouri t-importi l-CSS hna
const images = [
  "https://images.unsplash.com/photo-1692369584496-3216a88f94c1?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1627920769541-daa658ed6b59?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&q=80",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1600&q=80",
];
const Home = () => {
   const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="home-wrapper">
      {/* ===== HERO SECTION ===== */}
    <section
        className="hero-container"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url("${images[current]}")`
        }}
      >
        <div className="ai-badge">
          <span className="ai-dot"></span>
          <span>AI-Powered Agriculture</span>
        </div>

        <h1 className="hero-main-title">Today's intelligence,</h1>
        <h1 className="hero-highlight"> tomorrow's farming</h1>
        
        <p className="hero-p">
          Get the best crops based on soil, weather and environment using our advanced AI recommendation engine.
        </p>

        <div className="btn-group">
          <Link to="/service" className="btn-green">Get Started →</Link>
          <a href="#services" className="btn-outline">Learn More</a>
        </div>
         {/* Dots */}
        <div className="dots-container">
          {images.map((_, i) => (
            <span
              key={i}
              onClick={() => setCurrent(i)}
              className={`dot ${i === current ? 'dot-active' : ''}`}
            />
          ))}
        </div>
      </section>

      {/* ===== SERVICES SECTION ===== */}
      <section id="services" className="services-container">
        <p className="section-label">OUR SERVICES</p>
        <h2 className="section-title">Precision Farming Tools</h2>
        <p className="section-desc">
          We combine data science with agricultural expertise to help you maximize your yield and minimize risks.
        </p>

        <div className="service-grid">
          {[
            { icon: '🔬', bg: '#e8f0fe', title: 'Soil Analysis', desc: 'Giving the location allows for an in-depth analysis of soil NPK levels, pH, and moisture content.' },
            { icon: '⛅', bg: '#fff3e0', title: 'Weather Prediction', desc: 'Real-time weather tracking and seasonal forecasts.' },
            { icon: '🧠', bg: '#e8f5e9', title: 'Smart Suggestions', desc: 'AI-powered recommendations tailored to soil and environmental characteristics, connection to create a custom machine learning model via CSV file import, and a recommendations page that uses this model..' },
          ].map((item, i) => (
            <div key={i} className="service-card">
              <div className="service-icon" style={{ backgroundColor: item.bg }}>{item.icon}</div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" className="about-container">
        <div className="about-img-wrapper">
          <div className="about-circle-bg"></div>
          <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&q=80" alt="plants" className="about-img" />
        </div>

        <div className="about-content" style={{ flex: 1 }}>
          <p className="section-label">ABOUT US</p>
          <h2 className="section-title">Bridging Technology<br />and Tradition</h2>
          <p className="section-desc">Our mission is to empower farmers worldwide with data-driven insights.</p>
          
          {['95% accuracy', 'Real-time monitoring', 'Sustainable practices'].map((item, i) => (
            <div key={i} className="check-item" style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <span style={{ color: '#22c55e' }}>✓</span> {item}
            </div>
          ))}
        </div>
      </section>

     {/* ===== FOOTER SECTION ===== */}
      <footer className="footer-container">
        <div className="footer-grid">
          
          {/* Section Logo & Text */}
          <div className="footer-logo-section">
            <div className="footer-logo-wrapper">
              <div className="logo-icon-bg">
                <span style={{ fontSize: '20px' }}>🌱</span>
              </div>
              <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Crop Recommendation</span>
            </div>
            <p className="footer-text">
              Empowering farmers with AI-driven insights to build a more sustainable and productive future for agriculture.
            </p>
            <div className="social-icons">
              <span title="Twitter" style={{ cursor: 'pointer' }}>🐦</span>
              <span title="LinkedIn" style={{ cursor: 'pointer' }}>💼</span>
              <span title="GitHub" style={{ cursor: 'pointer' }}>🐙</span>
            </div>
          </div>

          {/* Sections Links (Product & Company) */}
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Case Studies', 'Reviews'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
          ].map((col, i) => (
            <div key={i} className="footer-column">
              <h4 className="footer-column-title">{col.title}</h4>
              {col.links.map((link, j) => (
                <p 
                  key={j} 
                  className="footer-link"
                  style={{ color: (j === 1 && i === 1) ? '#22c55e' : '' }} // Highlight 'Careers' bhal l-image
                >
                  {link}
                </p>
              ))}
            </div>
          ))}

          {/* Section Newsletter */}
          <div className="footer-newsletter">
            <h4 className="footer-column-title">Newsletter</h4>
            <p className="footer-text" style={{ marginBottom: '16px' }}>
              Get the latest updates on smart farming.
            </p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Email address" 
                className="newsletter-input" 
              />
              <button className="newsletter-btn">Join</button>
            </div>
          </div>
        </div>

        <hr style={{ borderColor: '#e5e5e5', margin: '24px 0' }} />

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p style={{ color: '#999', fontSize: '13px' }}>
            © 2024 Crop Recommendation System. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((t, i) => (
              <span key={i} className="footer-link" style={{ fontSize: '13px', color: '#999' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;