import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const UserProgress = () => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/get_progress")
      .then((res) => res.json())
      .then((data) => setActivities(data))
      .catch((err) => console.error("Erreur de récupération :", err));
  }, []);

  const chartData = {
    labels: activities.map((a) => new Date(a.timestamp).toLocaleDateString()),
    datasets: [
      {
        label: "Durée (min)",
        data: activities.map((a) => a.duration),
        borderColor: "#FF6B00",
        backgroundColor: "transparent",
        tension: 0.2
      },
      {
        label: "Intensité",
        data: activities.map((a) => a.intensity),
        borderColor: "#00BFFF",
        backgroundColor: "transparent",
        tension: 0.2
      },
      {
        label: "Calories brûlées",
        data: activities.map((a) => a.caloriesBurned),
        borderColor: "#FFD700",
        backgroundColor: "transparent",
        tension: 0.2
      },
      {
        label: "Fréquence cardiaque",
        data: activities.map((a) => a.heartRate),
        borderColor: "#8A2BE2",
        backgroundColor: "transparent",
        tension: 0.2
      }
    ]
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>📊 Évolution de vos activités physiques</h1>
        {activities.length > 0 ? (
          <Line data={chartData} />
        ) : (
          <p style={{ color: 'white', marginTop: '2rem' }}>Chargement des données...</p>
        )}
      </div>
    </div>
  );
};

// --- Styles FitnesIA ---
const containerStyle = {
  backgroundColor: "#0D1B2A",
  minHeight: "100vh",
  padding: "2rem",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
};

const cardStyle = {
  backgroundColor: "#1B263B",
  padding: "2rem",
  borderRadius: "10px",
  maxWidth: "800px",
  width: "100%",
  boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
  color: "#ffffff"
};

const titleStyle = {
  color: "#FF6B00",
  textAlign: "center",
  marginBottom: "1.5rem",
  fontSize: "1.8rem"
};

export default UserProgress;
