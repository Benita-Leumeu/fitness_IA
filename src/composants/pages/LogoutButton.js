import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LogoutPage = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleLogout = () => {
    fetch('http://localhost:5000/api/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Erreur lors de la déconnexion.');
        }
        return res.json();
      })
      .then(() => {
        localStorage.removeItem('token');
        setSuccessMessage('Déconnexion réussie !');
        setTimeout(() => {
          navigate('/register');
        }, 2000);
      })
      .catch((error) => {
        console.error('Erreur lors de la requête:', error);
        setErrorMessage('Erreur lors de la déconnexion.');
      });
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={titleStyle}>Déconnexion </h2>
        <p style={paragraphStyle}>
          Vous êtes sur le point de vous déconnecter.<br /> Merci d’avoir utilisé <strong>FitnesIA</strong> !<br />
          Un sondage vous sera proposé pour nous aider à nous améliorer.
        </p>

        {successMessage && <p style={successStyle}>{successMessage}</p>}
        {errorMessage && <p style={errorStyle}>{errorMessage}</p>}

        <button onClick={handleLogout} style={buttonStyle}>Se déconnecter</button>
      </div>
    </div>
  );
};

// --- Styles FitnesIA avec image en fond ---
const containerStyle = {
  backgroundImage: 'url("/images/fitness-bg.jpg")', // remplace par ton image si besoin
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
  padding: '2rem',
};

const boxStyle = {
  backgroundColor: 'rgba(13, 27, 42, 0.9)',
  padding: '2rem',
  borderRadius: '10px',
  maxWidth: '500px',
  width: '90%',
  boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
  color: '#ffffff',
  textAlign: 'center',
};

const titleStyle = {
  color: '#FF6B00',
  marginBottom: '1rem',
};

const paragraphStyle = {
  fontSize: '1rem',
  lineHeight: '1.6',
  marginBottom: '1.5rem',
};

const successStyle = {
  color: 'lime',
  fontWeight: 'bold',
  marginBottom: '1rem',
};

const errorStyle = {
  color: 'red',
  fontWeight: 'bold',
  marginBottom: '1rem',
};

const buttonStyle = {
  backgroundColor: '#FF6B00',
  color: '#fff',
  border: 'none',
  padding: '12px 24px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '1rem',
  fontWeight: 'bold',
};

export default LogoutPage;
