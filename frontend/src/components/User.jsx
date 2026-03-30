import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const User = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // 1. Verification dyal password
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

      const data = await response.json();

      if (response.ok) {
       localStorage.setItem('user', JSON.stringify({ email: formData.email, nom: formData.nom }));
    localStorage.setItem('isLoggedIn', 'true');

    // Sifto l-dashboard (mashi login)
    setTimeout(() => {
        navigate('/dashboard'); // <--- Sifto nishan hna
        window.location.reload(); 
    }, 1500);
      } else {
        setError(data.error || "Une erreur est survenue.");
      }
    } catch (err) {
      setError("Impossible de se connecter au serveur.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card mx-auto shadow-lg border-0" style={{ maxWidth: '450px', backgroundColor: '#f8f9fa' }}>
        <div className="card-body p-4">
          <h2 className="text-center mb-4" style={{ color: '#2c3e50', fontWeight: 'bold' }}>s'inscrire</h2>
          
          {error && <div className="alert alert-danger py-2 small text-center">{error}</div>}
          {success && <div className="alert alert-success py-2 small text-center">{success}</div>}

          <form onSubmit={handleRegister}>
            <div className="mb-3">
              <input type="text" name="nom" className="form-control" placeholder="nom" onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <input type="text" name="prenom" className="form-control" placeholder="prénom" onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <input type="email" name="email" className="form-control" placeholder="email" onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <input type="password" name="password" className="form-control" placeholder="password" onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <input type="password" name="confirmPassword" className="form-control" placeholder="confirmez votre mot de passe" onChange={handleChange} required />
            </div>

            <button className="btn btn-block text-white w-100" style={{ backgroundColor: '#A7D7C5', fontSize: '1.1rem' }}>
              s'inscrire
            </button>
          </form>

          <div className="mt-3 text-center">
            <p className="small text-muted">déjà membre? <Link to="/login" style={{ color: '#74B49B', fontWeight: 'bold' }}>se connecter</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;