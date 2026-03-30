import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Service from './components/Service';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import User from './components/User'; // Page d'inscription
import ShowData from './components/ShowData';

import Home from './components/Home';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
      
        <Route path="/" element={<Home></Home>} /> 
        <Route path="/service" element={<Service />} />
       <Route path="/login" element={<Login />} />
  <Route path="/register" element={<User />} />
  <Route path="/dashboard" element={<Dashboard />} /> 
  <Route path="/show-data" element={<ShowData />} />
      </Routes>
    </Router>
  );
}

export default App;