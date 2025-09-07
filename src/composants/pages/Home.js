import React, { useEffect } from "react";
import { io } from "socket.io-client";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const socket = io("http://localhost:5000");

const Home = () => {
  useEffect(() => {
    Notification.requestPermission().then((permission) => {
      if (permission === "granted") {
        toast.success("Bienvenue sur votre app FitnesIA ! ", {
          position: "top-right",
        });
      }
    });

    socket.on("notification", (data) => {
      toast.info(data.message, { position: "top-right" });
    });

    return () => {
      socket.off("notification");
    };
  }, []);

  const features = [
    {
      title: "Activités recommandées",
      image: "/images/Activite.jpg",
      description: "Des exercices personnalisés adaptés à vos objectifs.",
    },
    {
      title: "Suivi des progrès",
      image: "/images/Progres.png",
      description: "Visualisez vos performances au quotidien.",
    },
    {
      title: "Rappels d'exercices",
      image: "/images/rappel.jpg",
      description: "Ne ratez plus aucune séance avec nos rappels automatiques.",
    },
    {
      title: "Analyse des performances",
      image: "/images/Analyse.jpg",
      description: "Des statistiques basées sur vos efforts et vos progrès.",
    },
    {
      title: "Communauté engagée",
      image: "/images/communuate.jpg",
      description: "Partagez, motivez et soyez inspiré par d'autres utilisateurs.",
    },
  ];

  const styleSheet = document.styleSheets[0];
  styleSheet.insertRule(
    `@keyframes scrollTitle {
      0% { transform: translateX(100%); }
      100% { transform: translateX(-100%); }
    }`,
    styleSheet.cssRules.length
  );

  return (
    <div
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1554284126-aa88f22d8b74?auto=format&fit=crop&w=1400&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        minHeight: "100vh",
        fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      }}
    >
      {/* Overlay sombre */}
      <div
        style={{
          backgroundColor: "rgba(13, 27, 42, 0.88)",
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1, padding: "2rem", color: "#fff" }}>
        {/* Barre défilante du titre */}
        <div
          style={{
            overflow: "hidden",
            whiteSpace: "nowrap",
            backgroundColor: "#FF6B00",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "3rem",
          }}
        >
          <div
            style={{
              display: "inline-block",
              animation: "scrollTitle 12s linear infinite",
              fontSize: "1.8rem",
              fontWeight: "bold",
              color: "#ffffff",
            }}
          >
            FitnesIA - Votre Coach Intelligent
          </div>
        </div>

        {/* Titre principal centré */}
        <h2 style={{ textAlign: "center", color: "#FF6B00", marginBottom: "2rem" }}>
          Fonctionnalités Clés
        </h2>

        {/* Cartes des fonctionnalités */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
            marginTop: "1rem",
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#1B263B",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 4px 8px rgba(0,0,0,0.4)",
              }}
            >
              <img
                src={feature.image}
                alt={feature.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                }}
              />
              <div style={{ padding: "1rem" }}>
                <h3 style={{ color: "#FF6B00" }}>{feature.title}</h3>
                <p style={{ fontSize: "0.95rem", color: "#ddd" }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <ToastContainer />
      </div>
    </div>
  );
};

export default Home;
