import pandas as pd
import numpy as np
import os
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, accuracy_score

def determine_success(row):
    budget = row['budget']
    revenue = row['revenue']
    if revenue >= 2.5 * budget:
        return 'Blockbuster'
    elif revenue > budget:
        return 'Hit'
    else:
        return 'Flop'

def preprocess_and_train(csv_path):
    print(f"Loading data from {csv_path}...")
    df = pd.read_csv(csv_path)
    
    # Drop rows with null values (if any)
    df = df.dropna()
    
    # Determine target variable
    df['success_class'] = df.apply(determine_success, axis=1)
    
    # Keep original dataframe for future reference if needed, 
    # but for ML, we need encoded features.
    
    le_industry = LabelEncoder()
    le_genre = LabelEncoder()
    le_director = LabelEncoder()
    le_cast = LabelEncoder() # Simple encoding since it's mock string
    
    df['industry_enc'] = le_industry.fit_transform(df['industry'])
    df['genre_enc'] = le_genre.fit_transform(df['genre'])
    df['director_enc'] = le_director.fit_transform(df['director'])
    df['cast_enc'] = le_cast.fit_transform(df['cast'])
    
    # We use Budget, rating, and categorical encodings to predict.
    # We do NOT use revenue to predict, as revenue is what determines success after the fact.
    features = ['budget', 'rating', 'industry_enc', 'genre_enc', 'director_enc', 'cast_enc']
    X = df[features]
    y = df['success_class']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"Model trained with accuracy: {acc:.2f}")
    print(classification_report(y_test, y_pred))
    
    # Save model and encoders
    model_path = os.path.join(os.path.dirname(__file__), 'model.pkl')
    encoders_path = os.path.join(os.path.dirname(__file__), 'encoders.pkl')
    
    joblib.dump(model, model_path)
    joblib.dump({
        'industry': le_industry,
        'genre': le_genre,
        'director': le_director,
        'cast': le_cast
    }, encoders_path)
    
    print(f"Model saved to {model_path}")

if __name__ == '__main__':
    csv_path = os.path.join(os.path.dirname(__file__), '..', 'dataset.csv')
    if not os.path.exists(csv_path):
        print("dataset.csv not found! Run generate_dataset.py first.")
    else:
        preprocess_and_train(csv_path)
