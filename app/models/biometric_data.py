# app/models/biometric_data.py
from app import db
from datetime import datetime

class BiometricData(db.Model):
    __tablename__ = 'biometric_data'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    calories_burned = db.Column(db.Integer, nullable=True)
    heart_rate = db.Column(db.Integer, nullable=True)
    steps = db.Column(db.Integer, nullable=True)
    date = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)  # Vérifie cette ligne

    user = db.relationship('User', backref=db.backref('biometric_data', lazy=True))