import React, { useState, useEffect } from 'react';

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState(null);
  const [adjustedRecommendations, setAdjustedRecommendations] = useState(null);
  const [IA_Score, setIAScore] = useState(null);
  const [congratulatoryMessage, setCongratulatoryMessage] = useState(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/recommendations/some-user-id', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            heart_rate: 140,
            calories_burned: 220,
            mood: 0,
            exercise_duration: 30,
          }),
        });

        const data = await response.json();
        setRecommendations(data.recommendations);
        setAdjustedRecommendations(data.adjusted_recommendations);
        setIAScore(data.IA_score);
        setCongratulatoryMessage(data.congratulatory_message);
      } catch (error) {
        console.error('Erreur lors de la récupération des recommandations:', error);
      }
    };

    fetchRecommendations();
  }, []);

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}> Recommandations Personnalisées</h2>

        <h3 style={subtitleStyle}> Basées sur des Règles :</h3>
        {recommendations ? (
          recommendations.map((rec, index) => (
            <div key={index} style={recBoxStyle}>
              <p><strong>Exercice :</strong> {rec.exercise}</p>
              <p><strong>Durée :</strong> {rec.duration} min</p>
              <p><strong>Calories à brûler :</strong> {rec.calories_to_burn}</p>
            </div>
          ))
        ) : (
          <p style={textStyle}>Chargement des recommandations...</p>
        )}

        <h3 style={subtitleStyle}> Ajustées par l'IA :</h3>
        <p style={highlightStyle}>{adjustedRecommendations || "Analyse en cours..."}</p>

        <div style={{ marginTop: '20px' }}>
          <h4 style={{ color: '#FF6B00' }}>🔹 Score IA :</h4>
          <p style={scoreStyle}>{IA_Score !== null ? IA_Score : "Non disponible"}</p>
          <small style={textStyle}><i>Un score plus élevé indique une recommandation plus personnalisée.</i></small>
        </div>

        {congratulatoryMessage && (
          <div style={messageStyle}>
            <p>{congratulatoryMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
};

//  Styles FitnesIA
const containerStyle = {
  backgroundColor: '#0D1B2A',
  minHeight: '100vh',
  padding: '2rem',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'start',
  fontFamily: 'Segoe UI, sans-serif',
};

const cardStyle = {
  backgroundColor: '#1B263B',
  padding: '2rem',
  borderRadius: '12px',
  color: '#fff',
  width: '100%',
  maxWidth: '700px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
};

const titleStyle = {
  color: '#FF6B00',
  marginBottom: '1rem',
  textAlign: 'center'
};

const subtitleStyle = {
  color: '#FF6B00',
  marginTop: '1.5rem'
};

const recBoxStyle = {
  backgroundColor: '#324968',
  padding: '1rem',
  borderRadius: '8px',
  marginBottom: '1rem',
};

const textStyle = {
  color: '#ccc',
};

const highlightStyle = {
  backgroundColor: '#2E4372',
  padding: '1rem',
  borderRadius: '8px',
  marginTop: '0.5rem',
  color: '#fff',
};

const scoreStyle = {
  fontSize: '1.4rem',
  color: 'lime',
  fontWeight: 'bold'
};

const messageStyle = {
  backgroundColor: '#2e7d32',
  padding: '1rem',
  borderRadius: '8px',
  marginTop: '2rem',
  color: '#fff',
  textAlign: 'center',
  fontWeight: 'bold'
};

export default Recommendations;
