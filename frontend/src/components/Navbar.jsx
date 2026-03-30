import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 40px', backgroundColor: '#1a2e1a', position: 'sticky', top: 0, zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          backgroundColor: '#22c55e', borderRadius: '10px',
          width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <span style={{ fontSize: '20px' }}>🌱</span>
        </div>
        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>SmartCrop Advisor</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <Link to="/" style={{ color: '#ccc', textDecoration: 'none', fontSize: '15px' }}>Home</Link>
        <Link to="/service" style={{ color: '#ccc', textDecoration: 'none', fontSize: '15px' }}>Services</Link>

        <Link to="/login" style={{
          backgroundColor: '#22c55e', color: 'white', padding: '10px 24px',
          borderRadius: '25px', textDecoration: 'none', fontWeight: 'bold', fontSize: '15px'
        }}>Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;