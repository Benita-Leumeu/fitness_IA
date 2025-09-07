from flask import Blueprint, jsonify

progress_bp = Blueprint('get_progress', __name__)

activities = [
  {"timestamp": "2025-02-01T12:00:00", "duration": 30, "intensity": 5, "calories": 120, "heartRate": 110},
  {"timestamp": "2025-02-02T12:00:00", "duration": 45, "intensity": 6, "calories": 130, "heartRate": 120},
  {"timestamp": "2025-02-03T12:00:00", "duration": 60, "intensity": 7, "calories": 100, "heartRate": 130}
]
  # Liste temporaire des activités

# Route pour obtenir l'activité la plus récente
@progress_bp.route('/api/get_progress', methods=['GET'])
def get_progress():
    if not activities:
        return jsonify([]), 200  # Renvoie une liste vide, pas un objet

    last_activity = activities[-1]
    return jsonify([last_activity]), 200  # Renvoie une liste contenant la dernière activité
