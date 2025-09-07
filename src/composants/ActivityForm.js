import React, { useState } from 'react';

const ActivityForm = () => {
  const [activityType, setActivityType] = useState('');
  const [duration, setDuration] = useState('');
  const [caloriesBurned, setCaloriesBurned] = useState('');
  const [steps, setSteps] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      activityType,
      duration: Number(duration),
      caloriesBurned: Number(caloriesBurned),
      steps: Number(steps),
    };

    try {
      const response = await fetch('http://127.0.0.1:5000/api/log_activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (response.ok) {
        setStatus('✅ Activité enregistrée avec succès');
      } else {
        setStatus(result.error || '❌ Erreur lors de l\'enregistrement');
      }
    } catch (error) {
      console.error('Erreur :', error);
      setStatus('❌ Erreur de connexion');
    }
  };

  return (
    <div style={containerStyle}>
      <div style={formBoxStyle}>
        <h1 style={titleStyle}>Enregistrer une activité physique</h1>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            type="text"
            placeholder="Type d'activité"
            value={activityType}
            onChange={(e) => setActivityType(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="number"
            placeholder="Durée (minutes)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="number"
            placeholder="Calories brûlées"
            value={caloriesBurned}
            onChange={(e) => setCaloriesBurned(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="number"
            placeholder="Nombre de pas"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            required
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>Soumettre</button>
        </form>

        {status && (
          <p style={{ marginTop: '1rem', color: status.startsWith('✅') ? 'lime' : 'red', fontWeight: 'bold' }}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
};

// Styles FitnesIA avec image de fond
const containerStyle = {
  backgroundImage: 'url("/images/fitness-bg.jpg")', 
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'start',
  paddingTop: '5rem',
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
};

const formBoxStyle = {
  backgroundColor: 'rgba(13, 27, 42, 0.92)',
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

export default ActivityForm;
