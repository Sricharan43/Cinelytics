import sys
import os
import joblib
import pandas as pd

def predict_success(budget, rating, industry, genre, director, cast):
    try:
        model_path = os.path.join(os.path.dirname(__file__), 'model.pkl')
        encoders_path = os.path.join(os.path.dirname(__file__), 'encoders.pkl')
        
        if not os.path.exists(model_path) or not os.path.exists(encoders_path):
            print("Error: Model or encoders not found! Train the model first.", file=sys.stderr)
            sys.exit(1)
            
        model = joblib.load(model_path)
        encoders = joblib.load(encoders_path)
        
        # Safe transform for unseen labels
        def safe_transform(le, val):
            if val in le.classes_:
                return le.transform([val])[0]
            else:
                return 0 # Fallback to first class index 0
                
        ind_enc = safe_transform(encoders['industry'], industry)
        gen_enc = safe_transform(encoders['genre'], genre)
        dir_enc = safe_transform(encoders['director'], director)
        cas_enc = safe_transform(encoders['cast'], cast)
        
        # Ensure correct order: 'budget', 'rating', 'industry_enc', 'genre_enc', 'director_enc', 'cast_enc'
        X = pd.DataFrame([{
            'budget': float(budget),
            'rating': float(rating),
            'industry_enc': ind_enc,
            'genre_enc': gen_enc,
            'director_enc': dir_enc,
            'cast_enc': cas_enc
        }])
        
        prediction = model.predict(X)[0]
        print(prediction) # Will output Hit, Flop, or Blockbuster
    except Exception as e:
        print(f"Error: {str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == '__main__':
    if len(sys.argv) < 7:
        print("Usage: python predict.py <budget> <rating> <industry> <genre> <director> '<cast>'", file=sys.stderr)
        sys.exit(1)
        
    b = sys.argv[1]
    r = sys.argv[2]
    ind = sys.argv[3]
    gen = sys.argv[4]
    d = sys.argv[5]
    c = sys.argv[6]
    
    predict_success(b, r, ind, gen, d, c)
