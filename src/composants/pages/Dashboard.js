 import React, { useEffect, useState } from 'react';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({});
  const [error, setError] = useState('');

  const userName = JSON.parse(localStorage.getItem('user'))?.name || 'utilisateur';

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);
      setTimeout(() => {
        setUserData({
          workoutsThisWeek: 3,
          caloriesBurned: 950,
          goal: 'Perdre 2kg',
          goalProgress: 45,
          nextWorkout: 'Jeudi à 18h',
          recommendations: [
            {
              text: 'Hydrate-toi régulièrement ',
              image: '/images/hydratation.jpeg',
            },
            {
              text: 'Essaye une séance de HIIT ',
              image: '/images/HIT.jpeg',
            },
            {
              text: 'Ajoute 10min de stretching ',
              image: '/images/stret.jpeg',
            },
          ],
        });
        setLoading(false);
      }, 1000);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', color: '#fff', marginTop: '2rem' }}>
        Chargement...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', color: 'red', marginTop: '2rem' }}>
        Erreur : {error}
      </div>
    );
  }

  return (
    <div
      style={{
        padding: '2rem',
        fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
        backgroundColor: '#0D1B2A',
        color: '#ffffff',
        minHeight: '100vh',
      }}
    >
      {/* Message de bienvenue */}
      <h1
        style={{
          color: '#FF6B00',
          fontSize: '2.5rem',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '1.5rem',
        }}
      >
        Bienvenue sur FitnesIA !
      </h1>

      {/* Statistiques rapides */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem',
        }}
      >
        <div style={cardStyle}>
          <strong>🏋️‍♂️ {userData.workoutsThisWeek}</strong> séances cette semaine
        </div>
        <div style={cardStyle}>
          <strong> {userData.caloriesBurned}</strong> kcal brûlées
        </div>
        <div style={cardStyle}>
          <strong> Objectif :</strong> {userData.goal} ({userData.goalProgress}%)
        </div>
        <div style={cardStyle}>
          <strong> Prochaine séance :</strong> {userData.nextWorkout}
        </div>
      </div>

      {/* Recommandations visuelles */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#FF6B00', marginBottom: '1rem' }}> Recommandations du jour</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {userData.recommendations.map((rec, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#1B263B',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
              }}
            >
              <img
                src={rec.image}
                alt={rec.text}
                style={{ width: '100%', height: '150px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1rem' }}>
                <p style={{ fontSize: '1rem', color: '#fff' }}>{rec.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions rapides */}
      
    </div>
  );
};

// Styles réutilisables
const cardStyle = {
  backgroundColor: '#1B263B',
  padding: '1rem',
  borderRadius: '10px',
  textAlign: 'center',
  fontSize: '1rem',
  boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
};

const buttonStyle = {
  backgroundColor: '#FF6B00',
  color: '#fff',
  padding: '10px 20px',
  fontSize: '1rem',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontWeight: 'bold',
  transition: 'background-color 0.3s',
};

export default Dashboard;
