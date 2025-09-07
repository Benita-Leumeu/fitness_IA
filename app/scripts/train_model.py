# Exemple de code d'entraînement du modèle
from sklearn.ensemble import RandomForestClassifier

import joblib
import numpy as np
import pandas as pd

# Charger les données (remplacez cela par vos propres données)
X_train, y_train = ...

# Exemple d'entraînement
model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)  # Remplacez X_train et y_train par vos propres données

# Sauvegarde du modèle
joblib.dump(model, 'app/scripts/app/data/fitness_recommendation_model.pkl')
print("Modèle sauvegardé avec succès !")

