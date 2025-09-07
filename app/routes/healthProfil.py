from flask import Blueprint, request, jsonify
from app import db
from app.models.HealthProfile import HealthProfile

    
healthProfil_bp = Blueprint('healthProfil', __name__)

# Liste temporaire pour stocker les profils créés (en mémoire)
user_profiles = []

@healthProfil_bp.route('/api/health/create_profile', methods=['POST'])
def create_profile():
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'Données non reçues'}), 400

    print("Données reçues :", data)  # Debugging

    # Vérification des clés pour éviter KeyError
    main_goal = ",".join(data.get('main_goal', []))  # Renvoie une liste vide si absent
    target_weight = data.get('target_weight', 'Non spécifié')
    deadline = data.get('deadline', 'Non spécifié')
    preferred_activities = ",".join(data.get('preferred_activities', []))

    # Simuler une réponse
    return jsonify({
        'message': 'Profil créé avec succès',
        'profile': {
            'main_goal': main_goal,
            'target_weight': target_weight,
            'deadline': deadline,
            'preferred_activities': preferred_activities
        }
    })