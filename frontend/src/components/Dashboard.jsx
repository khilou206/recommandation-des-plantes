import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Veuillez sélectionner un fichier CSV !");

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:2800/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Modèle entraîné avec succès! Redirection...");
        setTimeout(() => {
          navigate('/service');
        }, 2000);
      } else {
        setMessage("Erreur: " + data.message);
      }
    } catch (error) {
      setMessage("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          
        </div>
        <nav className="side-nav">
          <a href="#" className="nav-item active">Training Center</a>
          <a href="/service" className="nav-item">Prediction Service</a>
          <a href="#" className="nav-item">Soil History</a>
          <a href="#" className="nav-item">Settings</a>
        </nav>
      </aside>

      {/* Main Area */}
      <main className="main-content">
        <header className="dash-header">
          <div className="welcome-text">
            <h1>Bonjour, {user?.prenom || 'User'} 👋</h1>
            <p>Intelligence Center • Data Training Node</p>
          </div>
          <div className="user-pill">
            <div className="avatar-circle">{user?.prenom?.[0] || 'A'}</div>
            <span>{user?.prenom}</span>
          </div>
        </header>

        <section className="training-zone">
          {/* Hero Decoration inside Dashboard */}
          <div className="training-hero">
             <div className="hero-overlay"></div>
             <div className="hero-info">
                <h3>Train your Model</h3>
                <p>Upload your field dataset (CSV) to calibrate the AI engine for your specific soil type.</p>
             </div>
          </div>

          {/* Upload Card */}
          <div className="upload-card">
            <div className="card-header">
              <h4>Dataset Upload</h4>
              <span className="status-badge">{loading ? "Processing" : "Ready"}</span>
            </div>
            
            <form onSubmit={handleUpload} className="upload-form">
              <div className="file-drop-area">
                <input 
                  type="file" 
                  onChange={(e) => setFile(e.target.files[0])} 
                  accept=".csv" 
                  id="fileInput"
                />
                <label htmlFor="fileInput">
                   <span className="upload-icon">📁</span>
                   {file ? <strong>{file.name}</strong> : "Click to browse or drop CSV file"}
                </label>
              </div>

              <button type="submit" className="btn-train" disabled={loading}>
                {loading ? (
                  <><span className="spinner"></span> Training Model...</>
                ) : "Start Training & Validation"}
              </button>
            </form>

            {message && (
              <div className={`status-msg ${message.includes('Erreur') ? 'err' : 'success'}`}>
                {message}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;