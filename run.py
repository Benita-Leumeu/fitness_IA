from app import create_app, socketio
import pickle

# Création de l'application et de l'instance Socket.IO
app, socketio = create_app()

try:
    with open("app/data/fitness_recommendation_model.pkl", "rb") as f:
        model = pickle.load(f)
    print("✅ Modèle chargé avec succès !")
except Exception as e:
    print(f"❌ Erreur en chargeant le modèle : {e}")

if __name__ == '__main__':
    # Lancer l'application avec Socket.IO
    socketio.run(app, host='127.0.0.1', port=5000, debug=True, allow_unsafe_werkzeug=True)
