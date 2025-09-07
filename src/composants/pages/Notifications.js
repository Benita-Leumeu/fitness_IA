import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const socket = io("http://localhost:5000");

const Notifications = () => {
  const [rappels, setRappels] = useState([]);
  const [heure, setHeure] = useState("");
  const [message, setMessage] = useState("");
  const [notifiedRappels, setNotifiedRappels] = useState(new Set());

  useEffect(() => {
    toast.dismiss();
    toast.success("Vous êtes à 80 % de votre objectif hebdomadaire. Continuez ! 💪", { position: "top-right" });

    socket.on("notifications", (data) => {
      toast.dismiss();
      toast.info(`📢 ${data.message}`, { position: "top-right", autoClose: 5000 });
    });

    return () => socket.off("notifications");
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/api/notifications")
      .then(res => res.json())
      .then(data => setRappels(data))
      .catch(() => toast.error("Erreur de récupération des rappels."));
  }, []);

  const creerRappel = () => {
    if (!heure || !message) {
      toast.error("Veuillez remplir tous les champs !");
      return;
    }

    fetch("http://localhost:5000/api/notifications", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ heure, message })
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          toast.error(`❌ ${data.error}`);
        } else {
          toast.success("✅ Rappel créé avec succès !");
          setRappels(prev => [...prev, { heure, message }]);
        }
      })
      .catch(() => toast.error("❌ Erreur lors de la création du rappel"));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTime = new Date().toTimeString().slice(0, 5);
      rappels.forEach(rappel => {
        if (rappel.heure === currentTime && !notifiedRappels.has(rappel.heure)) {
          toast.success(`🕒 Rappel : ${rappel.message}`, { position: "top-right", autoClose: 5000 });
          setNotifiedRappels(prev => new Set([...prev, rappel.heure]));
        }
      });
    }, 10000);
    return () => clearInterval(interval);
  }, [rappels, notifiedRappels]);

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}> Gestion des Rappels</h1>

        <div style={formStyle}>
          <label style={labelStyle}> Heure du Rappel :</label>
          <input
            type="time"
            value={heure}
            onChange={e => setHeure(e.target.value)}
            style={inputStyle}
          />

          <label style={labelStyle}> Message :</label>
          <input
            type="text"
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="C'est l'heure de votre séance !"
            style={inputStyle}
          />

          <button onClick={creerRappel} style={buttonStyle}>Créer un Rappel</button>
        </div>

        <h2 style={subtitleStyle}> Rappels Planifiés :</h2>
        <ul style={listStyle}>
          {rappels.map((r, index) => (
            <li key={index} style={listItemStyle}>🕒 {r.heure} - {r.message}</li>
          ))}
        </ul>
      </div>

      <ToastContainer />
    </div>
  );
};

// Styles FitnesIA
const containerStyle = {
  backgroundColor: '#0D1B2A',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '2rem',
  fontFamily: 'Segoe UI, sans-serif'
};

const cardStyle = {
  backgroundColor: '#1B263B',
  padding: '2rem',
  borderRadius: '12px',
  color: '#fff',
  width: '100%',
  maxWidth: '600px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.4)'
};

const titleStyle = {
  color: '#FF6B00',
  marginBottom: '1.5rem',
  textAlign: 'center'
};

const subtitleStyle = {
  color: '#FF6B00',
  marginTop: '2rem',
  marginBottom: '1rem'
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
};

const labelStyle = {
  fontWeight: 'bold'
};

const inputStyle = {
  padding: '10px',
  borderRadius: '6px',
  border: 'none',
  outline: 'none'
};

const buttonStyle = {
  backgroundColor: '#FF6B00',
  color: '#fff',
  border: 'none',
  padding: '10px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer'
};

const listStyle = {
  listStyle: 'none',
  padding: 0
};

const listItemStyle = {
  backgroundColor: '#324968',
  padding: '0.6rem',
  borderRadius: '6px',
  marginBottom: '0.5rem'
};

export default Notifications;
