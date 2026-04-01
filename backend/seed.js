const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const Movie = require('./models/Movie');

const CSV_FILE = path.join(__dirname, '..', 'dataset.csv');

async function seedDB() {
    await Movie.deleteMany({});
    console.log('Database cleared. Seeding starting...');
    
    return new Promise((resolve, reject) => {
        const results = [];
        fs.createReadStream(CSV_FILE)
            .pipe(csv())
            .on('data', (data) => {
                results.push({
                    title: data.title,
                    year: parseInt(data.year),
                    industry: data.industry,
                    genre: data.genre,
                    budget: parseFloat(data.budget),
                    revenue: parseFloat(data.revenue),
                    director: data.director,
                    cast: data.cast,
                    rating: parseFloat(data.rating),
                    votes: parseInt(data.votes)
                });
            })
            .on('end', async () => {
                try {
                    await Movie.insertMany(results);
                    console.log(`Successfully seeded ${results.length} movies.`);
                    resolve();
                } catch (err) {
                    console.error("Error seeding docs: ", err);
                    reject(err);
                }
            })
            .on('error', reject);
    });
}

module.exports = { seedDB };
