import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const User = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas!");
      return;
    }

    try {
      const response = await fetch('http://localhost:2800/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: formData.nom,
          prenom: formData.prenom,
          email: formData.email,
          password: formData.password
        })
      });

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify({ email: formData.email, nom: formData.nom }));
        localStorage.setItem('isLoggedIn', 'true');
        setTimeout(() => {
          navigate('/dashboard');
          window.location.reload();
        }, 1000);
      } else {
        const data = await response.json();
        setError(data.error || "Une erreur est survenue.");
      }
    } catch (err) {
      setError("Impossible de se connecter au serveur.");
    }
  };

  return (
    <main className="auth-main">
      <section className="hero-section">
  <img className="hero-img" src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=1000" alt="Agri" />
  
  <div className="hero-content">
    <div className="hero-badge">AI-Powered Analytics</div>
    
    <h1>Smart <span style={{color: 'var(--ag-primary-fixed)'}}>Farming</span> <br/> Intelligence.</h1>
    
    <p>Access high-precision satellite data and soil diagnostics to optimize your enterprise yield in real-time.</p>

    {/* Had l-grid ghadi i-3mmer l-khwa l-ta7t */}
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
          <h2 style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, marginBottom: '24px',color:'Darkgreen' }}>S'inscrire</h2>
          {error && <div className="error-msg">{error}</div>}
          <form onSubmit={handleRegister}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div className="input-container" style={{flex: 1}}>
                <label>Nom</label>
                <input type="text" name="nom" className="input-field" placeholder="Nom" onChange={handleChange} required />
              </div>
              <div className="input-container" style={{flex: 1}}>
                <label>Prénom</label>
                <input type="text" name="prenom" className="input-field" placeholder="Prénom" onChange={handleChange} required />
              </div>
            </div>
            <div className="input-container">
              <label>Email</label>
              <input type="email" name="email" className="input-field" placeholder="email@exemple.ag" onChange={handleChange} required />
            </div>
            <div className="input-container">
              <label>Password</label>
              <input type="password" name="password" className="input-field" placeholder="••••••••" onChange={handleChange} required />
            </div>
            <div className="input-container">
              <label>Confirm Password</label>
              <input type="password" name="confirmPassword" className="input-field" placeholder="••••••••" onChange={handleChange} required />
            </div>
            <button type="submit" className="btn-agri">s'inscrire</button>
          </form>
          <footer className="auth-footer">
            <p className="small text-muted">déjà membre? <Link to="/login" style={{ color: 'var(--ag-primary)', fontWeight: 'bold', textDecoration: 'none' }}>se connecter</Link></p>
          </footer>
        </div>
      </section>
    </main>
  );
};

export default User;