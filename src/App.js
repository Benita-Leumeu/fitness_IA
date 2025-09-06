import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './composants/pages/Home';
import Register from './composants/pages/RegisterPage';
import LoginForm from './composants/LoginForm';
import Dashboard from './composants/pages/Dashboard';
import HealthProfileForm from './composants/HealthProfileForm';
import SyncBiometricDataForm from './composants/SyncBiometricDataForm';
import ActivityForm from './composants/ActivityForm';
import Navbar from './composants/Navbar';
import Goals from './composants/pages/Goalss';
import Recommendations from './composants/pages/Recommendations';
import UserProgress from './composants/pages/Userprogress';
import Settings from './composants/pages/Settings';
import Notifications from './composants/pages/Notifications';
import LogoutButton from './composants/pages/LogoutButton';
import './styles/global.css';
import Chatbot from './composants/pages/Chatbot';

const appStyle = {
  backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/images/fitnesIA.png")',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  minHeight: '100vh',
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  color: 'white', // Pour bien contraster avec le fond sombre
  fontFamily: 'Arial, sans-serif'
};


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div style={appStyle}>
   
        <Navbar />
        <ToastContainer /> {/* Garde ceci pour que les notifications s'affichent */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<LoginForm setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/dashboard" element={<Dashboard isAuthenticated={isAuthenticated} />} />
          <Route path="/HealthProfile" element={<HealthProfileForm />} />
          <Route path="/SyncBiometricData" element={<SyncBiometricDataForm />} />
          <Route path="/recommendations/:user_id" element={<Recommendations />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/activity" element={<ActivityForm />} />
          <Route path="/userProgress" element={<UserProgress />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/logout" element={<LogoutButton />} />


        </Routes>
      <Chatbot />
      </div>
      
    </Router>
  );
}

export default App;
