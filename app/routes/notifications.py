from flask import Blueprint, jsonify, request
from app import socketio
from datetime import datetime, timedelta
from apscheduler.schedulers.background import BackgroundScheduler

notifications_bp = Blueprint('notifications', __name__)
scheduler = BackgroundScheduler()
scheduler.start()

rappels = []  # Liste pour stocker les rappels

def envoyer_notification(message):
    """Émet une notification de rappel via Socket.IO"""
    print(f"🔔 [SCHEDULER] Envoi de la notification : {message}")
    socketio.emit("notification", {"message": message})

@notifications_bp.route('/api/notifications', methods=['POST'])
def creer_rappel():
    data = request.json
    heure = data.get('heure')
    date = data.get('date')
    message = data.get('message')

    try:
        # Conversion de l'heure saisie en objet datetime
        heure_rappel = datetime.strptime(heure, "%H:%M").time()
        maintenant = datetime.now().time()

        # Calcul du délai avant l'envoi
        delta_minutes = (heure_rappel.hour - maintenant.hour) * 60 + (heure_rappel.minute - maintenant.minute)

        if delta_minutes >= 0:
            run_time = datetime.now() + timedelta(minutes=delta_minutes)
            scheduler.add_job(envoyer_notification, "date", run_date=run_time, args=[message])

            rappels.append({"heure": heure, "message": message})  # Stocker les rappels
            return jsonify({"message": "Rappel enregistré avec succès !"}), 200
        else:
            return jsonify({"error": "L'heure doit être dans le futur"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@notifications_bp.route('/api/notifications', methods=['GET'])
def get_rappels():
    return jsonify(rappels) 