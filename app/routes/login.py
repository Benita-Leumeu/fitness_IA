from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from app import db
from app.models.user import User

login_bp = Blueprint('login', __name__)

@login_bp.route('/login', methods=['POST'])
def login():
    # Récupérer les données JSON envoyées par le frontend
    data = request.get_json()

    if not data or not data.get('email') or not data.get('password'):
        return jsonify({"message": "Email and password are required"}), 400

    # Vérifier si l'utilisateur existe dans la base de données
    user = User.query.filter_by(email=data['email']).first()

    if not user:
        return jsonify({"message": "User not found"}), 404

    # Vérifier si le mot de passe est correct
    if not user.check_password(data['password']):
        return jsonify({"message": "Invalid credentials"}), 401

    # Créer un token JWT avec l'email comme identité
    access_token = create_access_token(identity={"email": user.email})

    # Retourner le message de succès avec le token
    return jsonify({
        "message": "Login successful!",
        "access_token": access_token
    }), 200
