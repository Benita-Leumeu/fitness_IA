from app import db
from datetime import datetime

class Goal(db.Model):
    __tablename__ = 'goals'

    id = db.Column(db.Integer, primary_key=True)  # Identifiant unique
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)  # Relation avec la table `users`
    main_goal = db.Column(db.String(100), nullable=False)  # Exemple : "Perte de poids"
    target_weight = db.Column(db.Float)
    deadline = db.Column(db.Date, nullable=True)  # Date limite
    preferred_activities = db.Column(db.Text, nullable=True)  # Activités préférées
    created_at = db.Column(db.DateTime, default=datetime.utcnow)  # Date de création de l'objectif

    # Relation vers l'utilisateur avec un backref unique
    user = db.relationship('User', backref='goals_list')  # Nomme-le 'goals_list' pour éviter le conflit

    # Définir la méthode `to_dict` à l'intérieur de la classe
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'main_goal': self.main_goal,
            'target_weight': str(self.target_weight),  # Convertir en string pour JSON
            'deadline': self.deadline,
            'preferred_activities': self.preferred_activities,
            'created_at': self.created_at
        }
