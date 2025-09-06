import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    acceptTerms: false,
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.acceptTerms) {
      setError('Vous devez accepter les conditions générales.');
      return;
    }

    try {
      const response = await axios.post(
        'http://127.0.0.1:5000/register',
        formData,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      alert(response.data.message);
      navigate('/login');
    } catch (error) {
      console.error('Registration error:', error);
      setError(error.response?.data?.message || 'Échec de l’inscription');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundImage: 'url("/images/fitness_bg.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '400px',
        width: '100%',
        padding: '30px',
        backgroundColor: 'rgba(27, 38, 59, 0.9)',
        color: '#fff',
        borderRadius: '10px',
        boxShadow: '0 0 15px rgba(0,0,0,0.5)'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '20px', color: '#FF6B00' }}>
          Créer un compte
        </h1>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '5px' }}>Nom</label>
            <input
              type="text"
              name="name"
              placeholder="Nom"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Mot de passe</label>
            <input
              type="password"
              name="password"
              placeholder="Mot de passe"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', fontSize: '14px' }}>
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
              required
              style={{ marginRight: '10px' }}
            />
            <label htmlFor="acceptTerms">
              J'accepte les <a href="/terms" target="_blank" style={{ color: '#FF6B00' }}>conditions générales</a>.
            </label>
          </div>

          <button type="submit" style={buttonStyle}>S'inscrire</button>
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  fontSize: '14px'
};

const buttonStyle = {
  padding: '10px',
  borderRadius: '8px',
  backgroundColor: '#FF6B00',
  color: '#fff',
  fontWeight: 'bold',
  border: 'none',
  cursor: 'pointer'
};

export default RegisterForm;
