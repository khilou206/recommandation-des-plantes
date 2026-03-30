import React, { useState } from 'react';
const plantImages = {
  "apple": "Apple.jpg",
  "banana": "Banana.jpg",
  "blackgram": "Blackgram.jpg",
  "chickpea": "Chickpea.png",
  "coffee": "Coffee.png",
  "cotton": "Cotton.jpg",
  "grapes": "Grapes.jpg",
  "jute": "Jute.jpg",
  "kidneybeans": "Kidneybeans.jpg",
  "lentil": "Lentil.jpg",
  "maize": "Maize.jpg",
  "mango": "Mango.jpg",
  "mothbeans": "Mothbeans.jpg",
  "mungbean": "Mungbean.jpeg",
  "muskmelon": "Muskmelon.jpg",
  "orange": "Orange.jpg",
  "papaya": "Papaya.jpg",
  "pigeonpeas": "Pigeonpeas.jpg",
  "pomegranate": "Pomegranate.jpg",
  "rice": "Rice.jpg",
  "watermelon": "Watermelon.jpg"
};
const Service = () => {
  // 1. State bach n-kheznou l-data dyal l-form
  const [formData, setFormData] = useState({
    Nitrogen: '',
    Phosporus: '',
    Potassium: '',
    Temperature: '',
    Humidity: '',
    pH: '',
    Rainfall: ''
  });

  // 2. State bach n-kheznou l-natija li ghat-ji mn Flask
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  // 3. Fonction dyal t-ghyir l-inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 4. Fonction dyal l-itissal b Flask
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:2800/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.prediction) {
        setPrediction(data.prediction);
      } else {
        setPrediction("Error: " + data.error);
      }
    } catch (error) {
      console.error("Error fetching prediction:", error);
      setPrediction("Impossible de se connecter au serveur.");
    }
    setLoading(false);
  };

  return (
    <div className="container my-5 p-5 bg-light rounded shadow">
      <h1 className="text-center mb-4" style={{ color: '#74B49B' }}>Crop Recommendation</h1>
      
      <form onSubmit={handleSubmit}>
        {/* Row 1: N, P, K */}
        <div className="row mt-3">
          <div className="col-md-4">
            <label className="form-label">Nitrogen (%)</label>
            <input type="number" name="Nitrogen" className="form-control" placeholder="Nitrogen" onChange={handleChange} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Phosphorus (mg)</label>
            <input type="number" name="Phosporus" className="form-control" placeholder="Phosphorus" onChange={handleChange} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Potassium (mg)</label>
            <input type="number" name="Potassium" className="form-control" placeholder="Potassium" onChange={handleChange} required />
          </div>
        </div>

        {/* Row 2: Temp, Humidity, pH */}
        <div className="row mt-4">
          <div className="col-md-4">
            <label className="form-label">Temperature (°C)</label>
            <input type="number" step="0.01" name="Temperature" className="form-control" placeholder="Temperature" onChange={handleChange} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Humidity (%)</label>
            <input type="number" step="0.01" name="Humidity" className="form-control" placeholder="Humidity" onChange={handleChange} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">pH Value</label>
            <input type="number" step="0.01" name="pH" className="form-control" placeholder="pH" onChange={handleChange} required />
          </div>
        </div>

        {/* Row 3: Rainfall */}
        <div className="row mt-4">
          <div className="col-md-4">
            <label className="form-label">Rainfall (mm/year)</label>
            <input type="number" step="0.01" name="Rainfall" className="form-control" placeholder="Rainfall" onChange={handleChange} required />
          </div>
        </div>

        {/* Submit Button */}
        <div className="row mt-5">
          <div className="col-md-12 text-center">
            <button type="submit" className="btn btn-lg text-white" style={{ backgroundColor: '#A7D7C5', border: 'none' }} disabled={loading}>
              {loading ? "Chargement..." : "Get Recommendation"}
            </button>
          </div>
        </div>
      </form>

    {/* Affichage dyal Natija m3a t-swira */}
{prediction && !prediction.includes("Error") && (
  <div className="card mt-5 bg-dark text-white mx-auto shadow-lg" style={{ width: '22rem', borderRadius: '15px', overflow: 'hidden' }}>
    {/* T-swira dyal l-nebta */}
    <img 
      src={`/plant/${plantImages[prediction.split(' ')[0].toLowerCase()]}`} 
      className="card-img-top" 
      alt={prediction}
      style={{ height: '200px', objectFit: 'cover' }}
      // Ila matla3tch t-swira
    />
   
    <div className="card-body text-center">
      <h5 className="card-title text-success fw-bold">Recommended Crop</h5>
      
      <p className="card-text fs-4 text-capitalize">{prediction}</p>
    </div>
  </div>
)}

{/* Ila kan error, a-fichi ghir l-message */}
{prediction && prediction.includes("Error") && (
  <div className="alert alert-danger mt-5 text-center">{prediction}</div>
)}
    </div>
  );
};

export default Service;