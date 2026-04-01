import pandas as pd
import numpy as np
import random
import os

def generate_indian_movie_data(num_records=5000):
    industries = ['Bollywood', 'Tollywood', 'Kollywood', 'Mollywood']
    industry_probs = [0.4, 0.3, 0.2, 0.1]
    
    genres = ['Action', 'Romance', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Sci-Fi']
    genre_multipliers = {'Action': 1.5, 'Romance': 0.8, 'Comedy': 1.0, 'Drama': 0.9, 'Thriller': 1.1, 'Horror': 0.7, 'Sci-Fi': 2.0}
    
    directors = ['S. S. Rajamouli', 'Prashanth Neel', 'Siddharth Anand', 'Atlee', 'Sandeep Reddy Vanga', 
                 'Lokesh Kanagaraj', 'Sukumar', 'Trivikram', 'Karan Johar', 'Rohit Shetty', 'Shankar']
    
    actors = ['Shah Rukh Khan', 'Prabhas', 'Allu Arjun', 'Ram Charan', 'Jr NTR', 'Yash',
              'Vijay', 'Ajith', 'Salman Khan', 'Aamir Khan', 'Ranbir Kapoor', 'Hrithik Roshan', 
              'Mohanlal', 'Mammootty', 'Fahadh Faasil', 'Nani', 'Dhanush', 'Suriya']
    
    data = []
    
    for i in range(1, num_records + 1):
        industry = np.random.choice(industries, p=industry_probs)
        genre = random.choice(genres)
        director = random.choice(directors)
        cast = f"{random.choice(actors)}, {random.choice(actors)}"
        
        # Budget Generation (in Crores)
        # Base budget depends on industry
        base_budget = {'Bollywood': 50, 'Tollywood': 45, 'Kollywood': 40, 'Mollywood': 15}[industry]
        budget = int(np.random.lognormal(mean=np.log(base_budget), sigma=0.6))
        budget = max(5, min(budget, 600)) # Cap between 5 Cr and 600 Cr
        
        # Rating 2.0 to 10.0
        rating = round(random.gauss(6.5, 1.5), 1)
        rating = max(2.0, min(rating, 9.8))
        
        # Revenue Generation based on budget, genre, rating
        # A good rating and High budget action movie increases revenue
        revenue_multiplier = (rating / 10.0) * genre_multipliers[genre] * random.uniform(0.5, 3.5)
        revenue = int(budget * revenue_multiplier)
        # Randomly assign flops or blockbusters
        if random.random() < 0.2: # 20% are huge blockbusters
            revenue = int(budget * random.uniform(2.5, 5.0))
        elif random.random() < 0.4: # 40% are flops
            revenue = int(budget * random.uniform(0.1, 0.8))
            
        votes = int(budget * rating * random.uniform(50, 400))
        
        data.append({
            'title': f'Movie_{i}',
            'year': random.randint(2010, 2024),
            'industry': industry,
            'genre': genre,
            'budget': budget,
            'revenue': revenue,
            'director': director,
            'cast': cast,
            'rating': rating,
            'votes': votes
        })
        
    df = pd.DataFrame(data)
    return df

if __name__ == '__main__':
    print("Generating 5000 records of mock Indian movie data...")
    df = generate_indian_movie_data(5000)
    
    # Save to parent dir where Node.js will access it
    output_path = os.path.join(os.path.dirname(__file__), '..', 'dataset.csv')
    df.to_csv(output_path, index=False)
    print(f"Dataset generated successfully at {output_path}!")
