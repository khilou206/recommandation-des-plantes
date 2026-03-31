import React, { useState } from 'react';
import './Service.css'; // Darori t-importi l-CSS

const plantImages = {
  "apple": "Apple.jpg", "banana": "Banana.jpg", "blackgram": "Blackgram.jpg",
  "chickpea": "Chickpea.png", "coffee": "Coffee.png", "cotton": "Cotton.jpg",
  "grapes": "Grapes.jpg", "jute": "Jute.jpg", "kidneybeans": "Kidneybeans.jpg",
  "lentil": "Lentil.jpg", "maize": "Maize.jpg", "mango": "Mango.jpg",
  "mothbeans": "Mothbeans.jpg", "mungbean": "Mungbean.jpeg", "muskmelon": "Muskmelon.jpg",
  "orange": "Orange.jpg", "papaya": "Papaya.jpg", "pigeonpeas": "Pigeonpeas.jpg",
  "pomegranate": "Pomegranate.jpg", "rice": "Rice.jpg", "watermelon": "Watermelon.jpg"
};

const Service = () => {
  const [formData, setFormData] = useState({
    Nitrogen: '', Phosporus: '', Potassium: '',
    Temperature: '', Humidity: '', pH: '', Rainfall: ''
  });

  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:2800/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      setPrediction(data.prediction || "Error: " + data.error);
    } catch (error) {
      setPrediction("Impossible de se connecter au serveur.");
    }
    setLoading(false);
  };

  return (
    <div className="service-page">
      <div className="main-card">
        <h1 className="title">Smart Analytics</h1>
        <p className="subtitle">Enter soil parameters to find the perfect crop</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-group">
              <label>Nitrogen (N)</label>
              <input type="number" name="Nitrogen" placeholder="e.g. 50" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Phosphorus (P)</label>
              <input type="number" name="Phosporus" placeholder="e.g. 40" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Potassium (K)</label>
              <input type="number" name="Potassium" placeholder="e.g. 35" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Temperature (°C)</label>
              <input type="number" step="0.01" name="Temperature" placeholder="e.g. 24.5" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Humidity (%)</label>
              <input type="number" step="0.01" name="Humidity" placeholder="e.g. 80" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>pH Level</label>
              <input type="number" step="0.01" name="pH" placeholder="e.g. 6.5" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Rainfall (mm)</label>
              <input type="number" step="0.01" name="Rainfall" placeholder="e.g. 100" onChange={handleChange} required />
            </div>
          </div>

          <div className="submit-container">
            <button type="submit" className="predict-btn" disabled={loading}>
              {loading ? "Analysing Soil..." : "Get Recommendation"}
            </button>
          </div>
        </form>

        {prediction && !prediction.includes("Error") && !prediction.includes("Impossible") && (
          <div className="result-card">
            <img 
              src={`/plant/${plantImages[prediction.toLowerCase().split(' ')[0]]}`} 
              className="result-image" 
              alt={prediction}
              onError={(e) => e.target.src = 'https://via.placeholder.com/400x250?text=Plant+Image'}
            />
            <div className="result-info">
              <h3>Recommended Crop</h3>
              <p>{prediction}</p>
            </div>
          </div>
        )}

        {prediction && (prediction.includes("Error") || prediction.includes("Impossible")) && (
          <div style={{ color: '#ff4d4d', textAlign: 'center', marginTop: '20px' }}>{prediction}</div>
        )}
      </div>
    </div>
  );
};

export default Service;