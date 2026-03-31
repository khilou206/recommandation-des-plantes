import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch('http://localhost:2800/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/dashboard');
        window.location.reload();
      } else { setError(data.message || "Identifiants incorrects"); }
    } catch (err) { setError("Erreur de connexion"); }
  };

  return (
    <main className="auth-main">
  <section className="hero-section">
      <img className="hero-img" src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=1000" alt="Agri" />
      
      <div className="hero-content">
        <div className="hero-badge">AI-Powered Analytics</div>
        
        <h1>Smart <span style={{color: 'var(--ag-primary-fixed)'}}>Farming</span> <br/> Intelligence.</h1>
        
        <p>Access high-precision satellite data and soil diagnostics to optimize your enterprise yield in real-time.</p>
        <div className="features-grid">
          <div className="feature-item">
            <span className="feature-icon">📊</span>
            <span className="feature-text">Real-time Data</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🌱</span>
            <span className="feature-text">Soil Analysis</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🛰️</span>
            <span className="feature-text">Satellite sync</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🛡️</span>
            <span className="feature-text">Secure Node</span>
          </div>
        </div>
      </div>
</section>

      <section className="form-section">
        <div className="auth-box">
          <h2 style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, marginBottom: '24px' }}>Sign in</h2>
          {error && <div className="error-msg">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="input-container">
              <label>Work Email</label>
              <input type="email" className="input-field" placeholder="name@company.ag" onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="input-container">
              <label>Password</label>
              <input type="password" className="input-field" placeholder="••••••••" onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <button type="submit" className="btn-agri">Sign In</button>
          </form>
          <footer className="auth-footer">
            <p className="small text-muted">déjà membre? <Link to="/register" style={{ color: 'var(--ag-primary)', fontWeight: 'bold', textDecoration: 'none' }}>s'inscrire</Link></p>
          </footer>
        </div>
      </section>
    </main>
  );
};

export default Login;