import pandas as pd
import random

# Générer des données d'entraînement factices
data = []
mood_options = ["fatigué", "normal", "énergisé"]
progression_options = ["stable", "en hausse", "en baisse"]
recommendations = ["Augmentez la durée", "Introduisez de nouvelles activités", "Faites une pause", "Continuez ainsi"]

for _ in range(500):
    heart_rate = random.randint(80, 180)  
    calories = random.randint(100, 500)  
    mood = random.choice(mood_options)
    duration = random.randint(10, 60)  
    progression = random.choice(progression_options)

    # Logique de recommandation basique
    if progression == "en baisse":
        rec = recommendations[0] if mood != "fatigué" else recommendations[2]
    elif progression == "stable":
        rec = recommendations[1]
    else:
        rec = recommendations[3]

    data.append([heart_rate, calories, mood, duration, progression, rec])

# Convertir en DataFrame
df = pd.DataFrame(data, columns=["heart_rate", "calories_burned", "mood", "exercise_duration", "progression", "recommendation"])

# Sauvegarde en CSV
df.to_csv("fitness_recommendations.csv", index=False)
print("✅ Données générées et sauvegardées dans fitness_recommendations.csv")
