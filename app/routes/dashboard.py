from flask import Blueprint, jsonify, session
from app.models.user import User  # Import de la classe User

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/api/dashboard', methods=['GET'])
def dashboard():
    if 'user_id' not in session:
        return jsonify({"message": "You are not authenticated"}), 401

    # Vous pouvez aussi renvoyer des données spécifiques de l'utilisateur
    user = User.query.get(session['user_id'])
    return jsonify({
        "message": "Welcome to your dashboard!",
        "user_data": {
            "email": user.email,
            "name": user.name
        }
    })