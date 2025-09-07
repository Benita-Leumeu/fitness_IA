from flask import Blueprint, request, jsonify
from app import socketio
from datetime import datetime

logactivity_bp = Blueprint('log_activity', __name__)

# Liste temporaire pour stocker les activités (remplacer par une base de données en production)
activities = []

@logactivity_bp.route('/api/log_activity', methods=['POST'])
def log_activity():
    activity_data = request.json  # Récupère les données envoyées par l'utilisateur
    print(f"Données reçues: {activity_data}")

    # Ajouter une estimation de l'intensité basée sur la durée (c'est un exemple simple)
    # Intensité peut être estimée en fonction de la durée et des calories, ou calculée différemment
    intensity = activity_data['duration'] / 10  # Juste une estimation pour cet exemple
    activity_data['intensity'] = intensity

    # Ajouter l'activité à la liste
    activities.append(activity_data)
    print(f"Activité enregistrée: {activity_data}")

    return jsonify({"message": "Activité enregistrée"}), 200
