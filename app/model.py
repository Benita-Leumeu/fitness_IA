import joblib
from sklearn.ensemble import RandomForestRegressor

class Model:
    def __init__(self, model_path):
        self.model_path = model_path
        self.model = self.load_model()

    def load_model(self):
        # Charger le modèle existant
        try:
            model = joblib.load(self.model_path)
            print(f"Modèle chargé depuis {self.model_path}")
        except Exception as e:
            print(f"Erreur lors du chargement du modèle: {e}")
            # Si le modèle n'existe pas ou est incompatible, créer un modèle par défaut
            model = RandomForestRegressor(n_estimators=100)  # Modèle de remplacement par défaut
            print("Modèle par défaut créé avec RandomForest")
        return model

    def predict(self, input_data):
        # Faire la prédiction avec le modèle
        try:
            prediction = self.model.predict(input_data)  # Ajuste selon la structure de ton modèle
            return prediction
        except Exception as e:
            print(f"Erreur lors de la prédiction: {e}")
            return None

    def retrain_model(self, features, labels):
        # Réentraîner le modèle avec de nouvelles données (features et labels)
        try:
            self.model.fit(features, labels)
            # Sauvegarder le modèle réentrainé
            joblib.dump(self.model, self.model_path)  # Sauvegarder sous le même fichier
            print(f"Modèle réentrainé et sauvegardé à {self.model_path}")
        except Exception as e:
            print(f"Erreur lors du réentraînement du modèle: {e}")
