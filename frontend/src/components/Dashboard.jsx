import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Importiha

const Dashboard = () => {
  const navigate = useNavigate(); // 2. Initializiha
  const user = JSON.parse(localStorage.getItem('user'));
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // Zidi hada bach l-user y-3ref rah kyn training

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file first!");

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
        // 3. Hadu houma l-lines l-mouhimmin
        setTimeout(() => {
          navigate('/service'); // Siftoh l-page dyal prediction
        }, 2000); // Khlih 2 seconds bach y-qra l-message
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
    <div className="container mt-5 text-center">
      <div className="bg-light p-5 rounded shadow">
        <h2 style={{color: '#74B49B'}}>Bienvenue {user?.prenom}</h2>
        <p>Chargez votre dataset pour entraîner le modèle</p>
        
        <form onSubmit={handleUpload} className="mt-4">
          <input type="file" onChange={(e) => setFile(e.target.files[0])} className="btn" accept=".csv" />
          <button type="submit" className="btn ml-2" style={{backgroundColor: '#A7D7C5'}} disabled={loading}>
            {loading ? "Entraînement en cours..." : "Train & Test"}
          </button>
        </form>

        {message && <p className="mt-3 fw-bold text-primary">{message}</p>}
      </div>
    </div>
  );
};
export default Dashboard;