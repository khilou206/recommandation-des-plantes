import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header style={{
      width: '100%',height:'60px',
      display: 'flex',
      justifyContent: 'center',
      paddingTop: '5px',paddingBottom:'5px',
      position: 'fixed',
      top: 0,
      zIndex: 1000,
      fontFamily: 'sans-serif'
    }}>
      <nav style={{
        display: 'flex',padding:'300px',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '99%',
        backgroundColor: 'rgba(10, 25, 15, 0.9)', 
        padding: '10px 30px',
        borderRadius: '50px',
        border: '1px solid rgba(34, 197, 94, 0.2)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ 
            color: '#22c55e', 
            fontWeight: '900', 
            fontSize: '20px',
            fontStyle: 'italic',
            letterSpacing: '0.5px'
          }}>
            SmartCrop Advisor
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <Link to="/" style={linkStyle}>HOME</Link>
          <Link to="/service" style={linkStyle}>SERVICES</Link>
          <Link to="/login" style={{
            ...linkStyle,
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            padding: '8px 20px',
            borderRadius: '20px',
            border: '1px solid #22c55e',
            color: '#22c55e'
          }}>
            LOGIN
          </Link>
        </div>
      </nav>
    </header>
  );
};
const linkStyle = {
  color: '#e0e0e0',
  textDecoration: 'none',
  fontSize: '12px',
  fontWeight: 'bold',
  letterSpacing: '1.5px',
  textTransform: 'uppercase', 
  transition: '0.3s'
};

export default Navbar;