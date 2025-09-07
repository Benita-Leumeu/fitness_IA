from flask import Flask
from flask_cors import CORS
from flask_socketio import SocketIO
from dotenv import load_dotenv
import os
from app.extensions import db, bcrypt, jwt, mail, login_manager
from config import Config
from app.model import Model

# Initialisation de Socket.IO
socketio = SocketIO(cors_allowed_origins="*")  # Permet les origines croisées
# Créer une instance du modèle
#model = Model()

def create_app():
    app = Flask(__name__)

    # Charger les variables d'environnement avant de configurer l'app
    load_dotenv()
    
    # Charger les configurations depuis la classe Config
    app.config.from_object(Config)
    
    # Configuration de l'application
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URI')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY')

    # Configurer Flask-Mail
    app.config['MAIL_SERVER'] = 'smtp.gmail.com'
    app.config['MAIL_PORT'] = 587
    app.config['MAIL_USE_TLS'] = True
    app.config['MAIL_USERNAME'] = 'apikey'
    app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
    app.config['MAIL_DEFAULT_SENDER'] = 'odettempungakabeya@gmail.com'


    # Initialisation des extensions
    db.init_app(app)  # Initialisation de la base de données
    bcrypt.init_app(app)
    jwt.init_app(app)
    mail.init_app(app)
    login_manager.init_app(app)
    socketio.init_app(app)  # Initialise Socket.IO avec l'application Flask

    # Charger le modèle User après l'initialisation de db
    from app.models.user import User

    # Fonction pour charger l'utilisateur par ID
    @login_manager.user_loader
    def load_user(user_id):
        return User.query.get(int(user_id))

    # Configurer CORS pour autoriser l'origine locale
    CORS(app, origins=["http://localhost:3000"], supports_credentials=True)  # Configuration CORS
    #CORS(app, origins=["*"], supports_credentials=True)
 # Charger le modèle Keras
    model = Model('app/scripts/app/data/fitness_recommendation_model.pkl')

    print(f"✅ Modèle chargé avec succès : {model}")
    # Ajouter les en-têtes CORS à chaque réponse
    @app.after_request
    def after_request(response):
        response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
        response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
        return response

    # Enregistrement des blueprints
    from app.routes.home import home_bp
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
    from app.routes.logout import logout_bp

    app.register_blueprint(register_bp)
    app.register_blueprint(login_bp)
    app.register_blueprint(dashboard_bp)
    app.register_blueprint(healthProfil_bp)
    app.register_blueprint(biometric_data_bp, url_prefix='/api/health')
    app.register_blueprint(recommendation_bp)
    app.register_blueprint(goals_bp, url_prefix='/api')
    app.register_blueprint(logactivity_bp)
    app.register_blueprint(progress_bp)
    app.register_blueprint(notifications_bp)
    app.register_blueprint(settings_bp, url_prefix='/api')
    app.register_blueprint(home_bp)
    app.register_blueprint(logout_bp)


    return app, socketio  # Retourne l'application et l'objet Socket.IO
