from flask import request, jsonify
import jwt
from functools import wraps
from app.models.user import get_user_by_id

def token_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            token = request.headers['Authorization'].split(" ")[1]
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
        
        try:
            data = jwt.decode(token, 'your_secret_key', algorithms=['HS256'])
            current_user = get_user_by_id(data['user_id'])  # Assure-toi que la fonction de récupération de l'utilisateur est correcte
        except Exception as e:
            return jsonify({'message': 'Token is invalid!'}), 401

        return f(current_user, *args, **kwargs)

    return decorated_function
