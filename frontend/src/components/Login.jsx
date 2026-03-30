import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Bach n-sifto l-user l-page khora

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
        // 1. Khzen m3loumat l-user f localStorage
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('isLoggedIn', 'true');
        
        // 2. Sifto l-page dyal service
        navigate('/dashboard');
        window.location.reload(); // Recharger bach l-Navbar t-t-update
      } else {
        setError(data.message || "Email ou mot de passe erroné");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card mx-auto shadow" style={{ maxWidth: '400px' }}>
        <div className="card-body p-4">
          <h3 className="text-center mb-4" style={{ color: '#2c3e50' }}>Se connecter</h3>
          
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Email" 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="mb-3">
              <input 
                type="password" 
                className="form-control" 
                placeholder="Password" 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            <button className="btn btn-block text-white" style={{ backgroundColor: '#A7D7C5', width: '100%' }}>
              Se connecter
            </button>
          </form>
          
          <div className="mt-3 text-center">
            <p className="small">Pas encore membre? <a href="/register" style={{color: '#74B49B'}}>S'inscrire</a></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;