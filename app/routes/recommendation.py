from flask import Blueprint, request, jsonify
from flask_cors import CORS
from app.model import Model
from app.services.recommendation_service import generate_simple_recommendations
from app.services.model_service import make_prediction
import numpy as np
import joblib

recommendation_bp = Blueprint('recommendations', __name__)

# Charger ton modèle
model = joblib.load('app/scripts/app/data/fitness_recommendation_model.pkl')

def generate_adjusted_recommendation(user_data):
    # Utiliser ton modèle pour prédire la recommandation ajustée
    prediction = model.predict([user_data])  # Assurez-vous que `user_data` est sous la bonne forme
    return prediction

# Fonction pour calculer un score de recommandation
def calculate_recommendation_score(user_data):
    try:
        heart_rate, calories_burned, steps = user_data  # Adapter selon les données reçues
        score = (heart_rate * 0.1) + (calories_burned * 0.2) + (steps * 0.3)
        return score
    except Exception as e:
        return None  # Si une erreur se produit, on retourne None pour signaler l'absence de score

# Fonction pour générer des recommandations basées sur un score
def generate_recommendations(score):
    if score is None:
        return [{'exercise': 'Étirements', 'duration': 15, 'calories_to_burn': 100}]
    
    if score >= 80:
        return [{'exercise': 'Course intense', 'duration': 45, 'calories_to_burn': 500}]
    elif score >= 50:
        return [{'exercise': 'Marche rapide', 'duration': 30, 'calories_to_burn': 300}]
    else:
        return [{'exercise': 'Étirements', 'duration': 15, 'calories_to_burn': 100}]

# Fonction pour ajuster les recommandations selon l'état de l'utilisateur
def adjust_recommendations(heart_rate, calories_burned, mood, exercise_duration):
    # Logique ajustée selon l'état
    if mood == 0:
        return "Take a rest and focus on recovery"
    elif mood == 1:
        return "Great mood! Keep up the hard work"
    else:
        return "Keep it steady, consistency is key"

@recommendation_bp.route('/api/recommendations/<user_id>', methods=['POST'])
@recommendation_bp.route('/api/recommendations/<user_id>', methods=['POST'])
def get_recommendations(user_id):
    data = request.get_json()
    
    try:
        heart_rate = data["heart_rate"]
        calories_burned = data["calories_burned"]
        mood = data["mood"]
        exercise_duration = data["exercise_duration"]
    except KeyError as e:
        return jsonify({"error": f"Missing key: {str(e)}"}), 400

    # Calculer le score IA
    user_data = [heart_rate, calories_burned, exercise_duration]  # Ajuste selon les données disponibles
    score = calculate_recommendation_score(user_data)
    
    # Générer les recommandations
    recommendations = generate_recommendations(score)
    
    # Ajuster les recommandations basées sur l'état de l'utilisateur
    adjusted_recommendations = adjust_recommendations(heart_rate, calories_burned, mood, exercise_duration)

    # Vérifier si le score IA est disponible
    if score is None:
        score = "Non disponible"
        congratulatory_message = None
    else:
        congratulatory_message = None
        if score > 100:
            congratulatory_message = f"Félicitations ! Vous avez atteint un score de {score}. Vous êtes sur la bonne voie !"

    return jsonify({
        "recommendations": recommendations,
        "adjusted_recommendations": adjusted_recommendations,
        "IA_score": score,  # Renvoi du score IA, ou "Non disponible" si absent
        "congratulatory_message": congratulatory_message  # Ajout du message de félicitations
    })
