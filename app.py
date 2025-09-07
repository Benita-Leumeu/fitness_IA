from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_socketio import SocketIO
from firebase_admin import credentials
#from tensorflow.keras.models import load_model
import os, joblib
from firebase_admin import credentials, initialize_app
from flask_session import Session
import sys

# Augmente la limite de récursion avant de démarrer l'application Flask
sys.setrecursionlimit(10000)


# Initialisation des extensions
db = SQLAlchemy()
bcrypt = Bcrypt()
jwt = JWTManager()
socketio = SocketIO(cors_allowed_origins="*")  # Maintenant, c'est fait après l'instanciation de `app`

def create_app():
    app = Flask(__name__)

    # Configuration de l'application
    app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:1234@localhost:5432/fitness_ai'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY')
    app.config['SESSION_TYPE'] = 'filesystem'  # Stockage en mémoire locale

    # Initialisation des extensions avec l'application
    db.init_app(app)
    bcrypt.init_app(app)
    jwt.init_app(app)
    Session(app)

    # Initialiser Firebase
    cred = credentials.Certificate(cred_path)
    firebase_app = initialize_app(cred)
    
    # Attacher Socket.IO à l'application
    socketio.init_app(app)

    # Obtenir le chemin absolu du fichier JSON
    BASE_DIR = os.path.dirname(os.path.abspath(__file__))
    cred_path = os.path.join(BASE_DIR, "../config/serviceAccountKey.json")
    # CORS pour permettre les connexions depuis le frontend
    CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

    # Charger le modèle ML ici (avec TensorFlow Keras)
   # Charger et tester le modèle au démarrage
    model = joblib.load('app/scripts/app/data/fitness_recommendation_model.pkl')
    print(type(model))  # Cela doit afficher un modèle compatible avec 'predict'
        
    # Enregistrement des blueprints
    from app.routes.register import register_bp
    from app.routes.login import login_bp
    from app.routes.dashboard import dashboard_bp
    from app.routes.healthProfil import healthProfil_bp
    from app.routes.biometric_data import biometric_data_bp
    from app.routes.recommendation import recommendation_bp
    from app.routes.goals import goals_bp
    from app.routes.log_activity import logactivity_bp
    from app.routes.get_progress import progress_bp
    from app.routes.notifications import notifications_bp
    from app.routes.settings import settings_bp
    from app.routes.home import home_bp
    from app.routes.logout import logout_bp

    # Enregistrement des blueprints avec l'application
    app.register_blueprint(register_bp, url_prefix='/register')
    app.register_blueprint(login_bp, url_prefix='/login')
    app.register_blueprint(dashboard_bp, url_prefix='/dashboard')
    app.register_blueprint(healthProfil_bp, url_prefix='/api/health')
    app.register_blueprint(biometric_data_bp, url_prefix='/api/health')
    app.register_blueprint(recommendation_bp)
    app.register_blueprint(goals_bp, url_prefix='/api')
    app.register_blueprint(logactivity_bp)
    app.register_blueprint(progress_bp)
    app.register_blueprint(notifications_bp, url_prefix='/api')
    app.register_blueprint(settings_bp, url_prefix='/api')
    app.register_blueprint(home_bp)
    app.register_blueprint(logout_bp)


    # Retourne le tuple avec app et socketio
    return app, socketio, model  # Retourne Flask, Socket.IO et le modèle ML
