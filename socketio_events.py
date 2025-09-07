from app import socketio
from flask_socketio import emit
import time
import threading
from flask_socketio import SocketIO

socketio = SocketIO(cors_allowed_origins="*")

def send_activity_updates():
    """ Fonction exécutée en arrière-plan pour envoyer des mises à jour d'activité. """
    while True:
        time.sleep(5)
        socketio.emit('activity_update', {
            'activityType': 'Course',
            'caloriesBurned': 50,
            'duration': 20,
            'steps': 2 
        

        })
        print("✅ Mise à jour de l'activité envoyée !")

@socketio.on('connect')
def on_connect():
    print("✅ Client connecté à Socket.IO !")

    # Lancer la mise à jour en arrière-plan
    thread = threading.Thread(target=send_activity_updates, daemon=True)
    thread.start()

import socketio

sio = socketio.Client()

@sio.on('notification')
def on_notification(data):
    print("📢 Notification reçue :", data)

sio.connect('http://localhost:5000')
sio.wait()
