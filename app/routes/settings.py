from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.gamification import db, Gamification

# Création du Blueprint
settings_bp = Blueprint('settings', __name__)

# Route combinée pour récupérer et mettre à jour les récompenses
@settings_bp.route('/settings', methods=['POST'])
def get_settings():
    # Exemple de retour JSON
    return jsonify({"points": 100, "badges": ["10 000 pas", "5 jours consécutifs"]})