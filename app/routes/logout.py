from flask import Blueprint, jsonify
from flask_login import logout_user

logout_bp = Blueprint('logout', __name__)

@logout_bp.route("/api/logout", methods=["POST"])
def logout():
    """ Déconnecte l'utilisateur """
    logout_user()  # Déconnexion de l'utilisateur
    return jsonify({"message": "Déconnexion réussie"}), 200
