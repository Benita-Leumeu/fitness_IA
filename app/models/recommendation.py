# app/models/recommendation.py

from app import db

class Recommendation(db.Model):
    __tablename__ = 'recommendations'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    exercise = db.Column(db.String(100), nullable=False)
    duration = db.Column(db.Integer, nullable=False)  # durée en minutes
    calories_to_burn = db.Column(db.Integer, nullable=False)  # calories à brûler
    intensity = db.Column(db.String(50), nullable=False)  # Intensité (ex : Faible, Moyenne, Haute)

    user = db.relationship('User', backref=db.backref('recommendations', lazy=True))  # Relation avec l'utilisateur
 # Fonction pour récupérer les recommandations d'un utilisateur
def get_user_data(user_id):
    # Récupérer les recommandations associées à l'utilisateur
    recommendations = Recommendation.query.filter_by(user_id=user_id).all()
    
    if not recommendations:
        return None  # Si aucune recommandation, retourner None
    
    # Retourner une liste des recommandations
    return [rec.content for rec in recommendations]