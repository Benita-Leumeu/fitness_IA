import React, { useEffect, useState } from 'react';

const Goalss = () => {
  const [goals, setGoals] = useState(null);

  useEffect(() => {
    const storedGoals = localStorage.getItem('goals');
    if (storedGoals) {
      setGoals(JSON.parse(storedGoals));
    }
  }, []);

  if (!goals) {
    return (
      <div style={containerStyle}>
        <p style={{ color: 'white' }}>Aucun objectif disponible.</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}> Mes Objectifs</h1>
        <div style={goalItemStyle}>
          <p><strong> Objectif principal :</strong> {goals.mainGoal.join(', ')}</p>
          <p><strong> Poids cible :</strong> {goals.targetWeight} kg</p>
          <p><strong> Échéance :</strong> {goals.deadline}</p>
          <p><strong> Activités préférées :</strong> {goals.preferredActivities.join(', ')}</p>
        </div>
      </div>
    </div>
  );
};

// Styles cohérents avec FitnesIA
const containerStyle = {
  backgroundColor: '#0D1B2A',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '2rem',
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
};

const cardStyle = {
  backgroundColor: '#1B263B',
  padding: '2rem',
  borderRadius: '10px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
  color: '#ffffff',
  maxWidth: '600px',
  width: '100%',
};

const titleStyle = {
  color: '#FF6B00',
  fontSize: '2rem',
  marginBottom: '1.5rem',
  textAlign: 'center',
};

const goalItemStyle = {
  lineHeight: '1.8',
  fontSize: '1.1rem',
};

export default Goalss;
