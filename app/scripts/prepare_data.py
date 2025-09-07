import pandas as pd

# Charger le fichier CSV
df = pd.read_csv("fitness_recommendations.csv")

# Mapper les valeurs textuelles en numériques
df["mood"] = df["mood"].map({"fatigué": 0, "normal": 1, "énergisé": 2})
df["progression"] = df["progression"].map({"stable": 0, "en hausse": 1, "en baisse": 2})
df["recommendation"] = df["recommendation"].astype("category").cat.codes  # Encoder en nombres

# Sauvegarde du fichier nettoyé
df.to_csv("fitness_recommendations_cleaned.csv", index=False)
print("✅ Données nettoyées et sauvegardées dans fitness_recommendations_cleaned.csv")
