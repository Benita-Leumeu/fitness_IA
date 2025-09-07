import React, { useState } from 'react';
import axios from 'axios';

const SyncBiometricDataForm = () => {
  const [formData, setFormData] = useState({
    user_id: '',
    calories: '',
    heart_rate: '',
    steps: '',
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedFormData = {
      ...formData,
      calories: Number(formData.calories),
      heart_rate: Number(formData.heart_rate),
      steps: Number(formData.steps),
    };

    axios.post('http://localhost:5000/api/health/sync_biometric_data', updatedFormData)
      .then(() => {
        setSuccessMessage('Données synchronisées avec succès !');
        setErrorMessage('');
        setTimeout(() => {
          window.location.href = `/recommendations/${updatedFormData.user_id}`;
        }, 1500);
      })
      .catch((error) => {
        setErrorMessage('Erreur lors de l’envoi. Veuillez réessayer.');
        setSuccessMessage('');
        console.error('Erreur :', error);
      });
  };

  return (
    <div style={containerStyle}>
      <div style={formBoxStyle}>
        <h1 style={titleStyle}>Synchroniser les données biométriques</h1>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            type="text"
            name="user_id"
            value={formData.user_id}
            onChange={handleChange}
            style={inputStyle}
            placeholder="ID de l'utilisateur"
            required
          />
          <input
            type="number"
            name="calories"
            value={formData.calories}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Calories brûlées"
            required
          />
          <input
            type="number"
            name="heart_rate"
            value={formData.heart_rate}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Fréquence cardiaque"
            required
          />
          <input
            type="number"
            name="steps"
            value={formData.steps}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Nombre de pas"
            required
          />

          <button type="submit" style={buttonStyle}>Soumettre</button>
        </form>

        {successMessage && <p style={successStyle}>✅ {successMessage}</p>}
        {errorMessage && <p style={errorStyle}>❌ {errorMessage}</p>}
      </div>
    </div>
  );
};

// === STYLES ===
const containerStyle = {
  backgroundImage: 'url("/images/fitness-bg.jpg")',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '2rem',
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
};

const formBoxStyle = {
  backgroundColor: 'rgba(13, 27, 42, 0.9)',
  padding: '2rem',
  borderRadius: '10px',
  width: '100%',
  maxWidth: '500px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
  color: '#ffffff',
};

const titleStyle = {
  color: '#FF6B00',
  textAlign: 'center',
  marginBottom: '1.5rem',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const inputStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '6px',
  fontSize: '1rem',
  border: '1px solid #ccc',
};

const buttonStyle = {
  backgroundColor: '#FF6B00',
  color: '#fff',
  border: 'none',
  padding: '12px',
  fontWeight: 'bold',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '1rem',
  marginTop: '1rem',
};

const successStyle = {
  color: 'lime',
  marginTop: '1rem',
  fontWeight: 'bold',
};

const errorStyle = {
  color: 'red',
  marginTop: '1rem',
};

export default SyncBiometricDataForm;
