import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function HealthProfileForm() {
  const [mainGoal, setMainGoal] = useState([]);
  const [targetWeight, setTargetWeight] = useState('');
  const [height, setHeight] = useState('');
  const [deadline, setDeadline] = useState('');
  const [preferredActivities, setPreferredActivities] = useState('');
  const navigate = useNavigate();

  const imc = targetWeight && height
    ? (targetWeight / ((height / 100) ** 2)).toFixed(1)
    : null;

  let imcStatus = '';
  if (imc) {
    imcStatus =
      imc < 18.5 ? 'Insuffisance pondérale' :
      imc < 25 ? 'Poids normal' :
      imc < 30 ? 'Surpoids' : 'Obésité';
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = {
      mainGoal,
      targetWeight,
      height,
      deadline,
      preferredActivities: preferredActivities.split(',').map(a => a.trim()),
    };

    try {
      await axios.post('http://127.0.0.1:5000/api/health/create_profile', formData);
      alert("Profil créé avec succès !");
      localStorage.setItem('goals', JSON.stringify(formData));
      navigate('/goals');
    } catch (error) {
      console.error("Erreur lors de la création du profil", error);
      alert("Erreur lors de la création du profil !");
    }
  };

  return (
    <div style={backgroundStyle}>
      <div style={formContainer}>
        <h1 style={titleStyle}>Créer votre profil santé</h1>

        <form onSubmit={handleSubmit} style={formStyle}>
          {/* Colonne gauche */}
          <div style={columnStyle}>
            <div>
              <label style={labelStyle}>Objectifs principaux</label>
              <select
                multiple
                value={mainGoal}
                onChange={(e) =>
                  setMainGoal([...e.target.selectedOptions].map(option => option.value))
                }
                style={inputStyle}
              >
                <option value="Weight Loss">Perte de poids</option>
                <option value="Muscle Gain">Prise de masse</option>
                <option value="Fitness">Fitness</option>
                <option value="Endurance Improvement">Endurance</option>
                <option value="Flexibility">Souplesse</option>
                <option value="Stress Reduction">Réduction du stress</option>
                <option value="Overall Wellness">Bien-être global</option>
                <option value="Cardio Health">Santé cardiaque</option>
                <option value="Injury Recovery">Récupération blessure</option>
                <option value="Mental Health">Santé mentale</option>
                <option value="Energy Boost">Énergie</option>
                <option value="Balanced Lifestyle">Mode de vie équilibré</option>
              </select>
            </div>

            <div>
              <label style={labelStyle}>Poids cible (kg)</label>
              <input
                type="number"
                value={targetWeight}
                onChange={(e) => setTargetWeight(e.target.value)}
                required
                placeholder="ex: 65"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Taille (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="ex: 170"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Colonne droite */}
          <div style={columnStyle}>
            <div>
              <label style={labelStyle}>Échéance</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Activités préférées</label>
              <input
                type="text"
                value={preferredActivities}
                onChange={(e) => setPreferredActivities(e.target.value)}
                placeholder="ex: Yoga, Course"
                required
                style={inputStyle}
              />
            </div>

            {imc && (
              <div>
                <label style={labelStyle}>IMC estimé</label>
                <p style={{ color: 'lime', fontWeight: 'bold' }}>
                  {imc} — {imcStatus}
                </p>
              </div>
            )}
          </div>

          {/* Bouton */}
          <div style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
            <button type="submit" style={buttonStyle}>Soumettre</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// === STYLES ===
const backgroundStyle = {
  backgroundImage: 'url("/images/fitness_bg.jpg")',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '20px',
};

const formContainer = {
  backgroundColor: 'rgba(27, 38, 59, 0.92)',
  padding: '30px',
  borderRadius: '12px',
  boxShadow: '0 0 15px rgba(0,0,0,0.5)',
  color: '#fff',
  maxWidth: '900px',
  width: '100%',
};

const titleStyle = {
  textAlign: 'center',
  color: '#FF6B00',
  marginBottom: '25px',
};

const formStyle = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '25px',
};

const columnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
};

const labelStyle = {
  fontWeight: 'bold',
  marginBottom: '4px',
};

const inputStyle = {
  padding: '10px',
  borderRadius: '6px',
  fontSize: '1rem',
  border: '1px solid #ccc',
};

const buttonStyle = {
  padding: '12px 24px',
  backgroundColor: '#FF6B00',
  color: '#fff',
  borderRadius: '6px',
  border: 'none',
  fontWeight: 'bold',
  fontSize: '1rem',
  cursor: 'pointer',
  marginTop: '1rem',
};

export default HealthProfileForm;
