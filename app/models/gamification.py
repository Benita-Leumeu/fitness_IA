from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Gamification(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_email = db.Column(db.String(100), db.ForeignKey('user.email'), nullable=False)
    points = db.Column(db.Integer, default=0)
    badges = db.Column(db.Text, default="")  # Stocker les badges sous forme de texte séparé par des virgules

    def to_dict(self):
        return {
            "user_email": self.user_email,
            "points": self.points,
            "badges": self.badges.split(",") if self.badges else []
        }
