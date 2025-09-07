import joblib

def load_model():
    # Charger le modèle
    model = joblib.load('app/scripts/app/data/fitness_recommendation_model.pkl')
    
    # Vérification du type du modèle
    print(type(model))  # Cela doit afficher un modèle compatible avec 'predict'
    
    return model

def make_prediction(input_data):
    model = load_model()
    
    # Faire la prédiction
    prediction = model.predict(input_data)  # Ajustez selon la structure de votre modèle
    return prediction
