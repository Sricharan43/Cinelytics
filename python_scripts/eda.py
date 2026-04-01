import pandas as pd
import os

def perform_eda():
    csv_path = os.path.join(os.path.dirname(__file__), '..', 'dataset.csv')
    if not os.path.exists(csv_path):
        print("Dataset not found!")
        return
        
    df = pd.read_csv(csv_path)
    print("Dataset Info:")
    print(df.info())
    print("\nSummary Statistics:")
    print(df.describe())
    
    print("\nIndustry Distribution:")
    print(df['industry'].value_counts())
    
    print("\nGenre Distribution:")
    print(df['genre'].value_counts())
    
    # Calculate profit
    df['profit'] = df['revenue'] - df['budget']
    
    top_genres = df.groupby('genre')['profit'].mean().sort_values(ascending=False)
    print("\nMost Profitable Genres (Avg Profit in Crores):")
    print(top_genres)
    
if __name__ == '__main__':
    perform_eda()
