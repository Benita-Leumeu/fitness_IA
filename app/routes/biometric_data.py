from flask import request, jsonify,Blueprint
from app import db
from app.models.biometric_data import BiometricData
biometric_data_bp = Blueprint('biometric_data', __name__)

@biometric_data_bp.route('/sync_biometric_data', methods=['POST'])
def sync_biometric_data():
    data = request.get_json()
    user_id = data['user_id']
    calories = data['calories']
    heart_rate = data['heart_rate']
    steps = data['steps']
    
    # Enregistrer les données biométriques dans la base de données
    biometric_data = BiometricData(user_id=user_id, calories_burned=calories, heart_rate=heart_rate, steps=steps)
    db.session.add(biometric_data)
    db.session.commit()

    return jsonify({"message": "Biometric data synchronized successfully!"}), 200