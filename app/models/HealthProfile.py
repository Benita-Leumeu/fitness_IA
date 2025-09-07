from app import db

class HealthProfile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    main_goal = db.Column(db.String(255), nullable=False)
    target_weight = db.Column(db.Float, nullable=False)
    deadline = db.Column(db.String(255), nullable=False)
    preferred_activities = db.Column(db.String(255), nullable=False)