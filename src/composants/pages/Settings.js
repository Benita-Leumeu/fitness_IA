import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const Settings = () => {
  const [user, setUser] = useState(null);
  const [rewards, setRewards] = useState({ points: 0, badges: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const accessToken = localStorage.getItem('access_token');
    if (accessToken) {
      try {
        const decoded = jwtDecode(accessToken);
        const userEmail = decoded.sub?.email;
        if (userEmail) {
          setUser({ email: userEmail });
          fetchRewards(accessToken);
        }
      } catch (error) {
        console.error("Erreur de décodage du token:", error);
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const fetchRewards = (accessToken) => {
    fetch("http://localhost:5000/settings", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      }
    })
      .then(res => res.ok ? res.json() : Promise.reject('Erreur serveur'))
      .then(data => {
        setRewards(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur récupération récompenses:", err);
        setLoading(false);
      });
  };

  const ajouterPoints = () => {
    const accessToken = localStorage.getItem("access_token");

    fetch("http://localhost:5000/api/settings", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        points: 10,
        badge: "10 000 pas en une journée"
      })
    })
      .then(res => res.json())
      .then(data => setRewards(data))
      .catch(err => console.error("Erreur mise à jour récompenses:", err));
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>⚙️ Paramètres de l'utilisateur</h2>
        {loading ? (
          <p style={textStyle}>Chargement...</p>
        ) : user ? (
          <p style={textStyle}><strong>Bienvenue,</strong> {user.email}</p>
        ) : (
          <p style={textStyle}>Utilisateur non connecté.</p>
        )}

        <div style={sectionStyle}>
          <h3 style={subtitleStyle}>🏅 Points accumulés :</h3>
          <p style={pointsStyle}>{rewards.points} points</p>
        </div>

        <div style={sectionStyle}>
          <h3 style={subtitleStyle}>🎖️ Badges débloqués :</h3>
          {rewards.badges.length > 0 ? (
            <ul style={badgeListStyle}>
              {rewards.badges.map((badge, index) => (
                <li key={index} style={badgeItemStyle}>🏆 {badge}</li>
              ))}
            </ul>
          ) : (
            <p style={textStyle}>Aucun badge débloqué.</p>
          )}
        </div>

        <button onClick={ajouterPoints} style={buttonStyle}>
          ➕ Gagner 10 points & débloquer un badge
        </button>
      </div>
    </div>
  );
};

// --- Styles pro FitnesIA ---
const containerStyle = {
  backgroundColor: '#0D1B2A',
  minHeight: '100vh',
  padding: '2rem',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
};

const cardStyle = {
  backgroundColor: '#1B263B',
  padding: '2rem',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
  maxWidth: '600px',
  width: '100%',
  color: '#fff',
};

const titleStyle = {
  color: '#FF6B00',
  textAlign: 'center',
  marginBottom: '1rem',
};

const subtitleStyle = {
  color: '#FF6B00',
  marginBottom: '0.5rem',
};

const sectionStyle = {
  marginBottom: '1.5rem',
};

const pointsStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: 'lime',
};

const badgeListStyle = {
  listStyle: 'none',
  paddingLeft: 0,
};

const badgeItemStyle = {
  backgroundColor: '#324968',
  padding: '0.5rem',
  borderRadius: '6px',
  marginBottom: '0.5rem',
};

const textStyle = {
  color: '#ffffff',
};

const buttonStyle = {
  backgroundColor: '#FF6B00',
  color: '#fff',
  border: 'none',
  padding: '12px 20px',
  fontSize: '1rem',
  borderRadius: '8px',
  cursor: 'pointer',
  width: '100%',
  marginTop: '1rem',
  fontWeight: 'bold',
};

export default Settings;
