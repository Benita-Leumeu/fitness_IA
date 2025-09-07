# app/services/recommendation_service.py
from app.models.recommendation import Recommendation
from app.models.biometric_data import BiometricData
from app import db

def generate_simple_recommendations(user_id):
    # Exemple de logique simple pour générer des recommandations
    recommendations = [
        {"exercise": "Running", "duration": 30, "calories_to_burn": 300},
        {"exercise": "Cycling", "duration": 45, "calories_to_burn": 400},
        {"exercise": "Yoga", "duration": 60, "calories_to_burn": 200},
    ]

    # Ajouter une logique pour adapter les recommandations à l'utilisateur
    # Exemple : Utiliser des données biométriques pour personnaliser les recommandations
    user_data = BiometricData.query.filter_by(user_id=user_id).order_by(BiometricData.date.desc()).first()

    if user_data:
        # Adaptez la logique ici, par exemple en ajustant la durée des exercices en fonction des données biométriques
        if user_data.heart_rate > 120:
            for rec in recommendations:
                rec["duration"] = rec["duration"] - 5  # Réduire la durée des exercices si la fréquence cardiaque est élevée

    return {"user_id": user_id, "recommendations": recommendations}


def adjust_recommendation(user_id):
    # Récupérer les dernières activités biométriques de l'utilisateur
    user_activities = BiometricData.query.filter_by(user_id=user_id).order_by(BiometricData.date.desc()).all()

    if user_activities:
        recent_activity = user_activities[0]  # Dernière activité
        recommendation = Recommendation.query.filter_by(user_id=user_id).first()

        if recommendation:
            if recent_activity.calories_burned > recommendation.calories_to_burn:
                recommendation.intensity += 1  # Augmenter l'intensité
            elif recent_activity.calories_burned < recommendation.calories_to_burn:
                recommendation.intensity -= 1  # Diminuer l'intensité

            db.session.commit()


def get_user_progress(user_id):
    # Récupérer les données biométriques de l'utilisateur
    activities = BiometricData.query.filter_by(user_id=user_id).all()
    total_calories = sum(activity.calories_burned for activity in activities)
    activities_count = len(activities)

    # Vous pouvez ajouter d'autres métriques de progression ici
    return {
        'calories_burned': total_calories,
        'activities_count': activities_count
    }
