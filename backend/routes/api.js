const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const path = require('path');
const { spawnSync } = require('child_process');

function runPythonPrediction(args) {
    const scriptPath = path.join(__dirname, '..', '..', 'python_scripts', 'predict.py');
    const pythonExec = path.join(__dirname, '..', '..', 'venv', 'bin', 'python');
    
    // args: [budget, rating, industry, genre, director, cast]
    const result = spawnSync(pythonExec, [scriptPath, ...args], { encoding: 'utf-8' });
    
    if (result.error) {
        console.error("Failed to start python child process.", result.error);
        return { error: 'Failed to start prediction script', details: result.error.message };
    }
    
    if (result.status !== 0) {
        console.error("Python script exited with error:", result.stderr);
        return { error: 'Prediction script error', details: result.stderr };
    }
    
    // Process output
    const prediction = result.stdout.trim().split('\n').pop();
    return { prediction };
}

// 1. Top Profitable Movies
router.get('/movies/top-profitable', async (req, res) => {
    try {
        const topMovies = await Movie.aggregate([
            { $addFields: { profit: { $subtract: ["$revenue", "$budget"] } } },
            { $sort: { profit: -1 } },
            { $limit: 10 }
        ]);
        res.json(topMovies);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Top Actors
router.get('/actors/top', async (req, res) => {
    try {
        const actors = await Movie.aggregate([
            { $project: { split_cast: { $split: ["$cast", ", "] }, revenue: 1, budget: 1, rating: 1 } },
            { $unwind: "$split_cast" },
            { $group: {
                _id: "$split_cast",
                avgRevenue: { $avg: "$revenue" },
                avgRating: { $avg: "$rating" },
                totalMovies: { $sum: 1 },
                totalHits: { $sum: { $cond: [ { $gt: ["$revenue", "$budget"] }, 1, 0 ] } }
            }},
            { $sort: { avgRevenue: -1 } }
        ]);
        res.json(actors);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// 3. Top Directors
router.get('/directors/top', async (req, res) => {
    try {
        const directors = await Movie.aggregate([
            { $group: {
                _id: "$director",
                avgRevenue: { $avg: "$revenue" },
                avgRating: { $avg: "$rating" },
                totalMovies: { $sum: 1 },
                totalHits: { $sum: { $cond: [ { $gt: ["$revenue", "$budget"] }, 1, 0 ] } }
            }},
            { $sort: { avgRevenue: -1 } }
        ]);
        res.json(directors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Genre Profitability
router.get('/genres/profitability', async (req, res) => {
    try {
        const genres = await Movie.aggregate([
            { $group: {
                _id: "$genre",
                avgRevenue: { $avg: "$revenue" },
                avgBudget: { $avg: "$budget" },
                avgProfit: { $avg: { $subtract: ["$revenue", "$budget"] } }
            }},
            { $sort: { avgProfit: -1 } }
        ]);
        res.json(genres);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 5. Industry Analysis
router.get('/industry/analysis', async (req, res) => {
    try {
        const industries = await Movie.aggregate([
            { $group: {
                _id: "$industry",
                totalMovies: { $sum: 1 },
                avgRevenue: { $avg: "$revenue" },
                avgBudget: { $avg: "$budget" },
                avgRating: { $avg: "$rating" }
            }},
            { $sort: { totalMovies: -1 } }
        ]);
        
        // Let's get total overview metrics as well to return in this endpoint
        const totalCount = await Movie.countDocuments();
        const totalIndustries = industries.length;
        
        res.json({
            overview: { totalMovies: totalCount, totalIndustries },
            industries
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 6. Predict Success
router.post('/predict-success', (req, res) => {
    const { budget, rating, industry, genre, director, cast } = req.body;
    if (!budget || !rating || !industry || !genre || !director || !cast) {
        return res.status(400).json({ error: "Missing required parameters" });
    }
    
    const result = runPythonPrediction([
        budget.toString(), 
        rating.toString(), 
        industry, 
        genre, 
        director, 
        cast
    ]);
    
    if (result.error) {
        return res.status(500).json(result);
    }
    
    res.json({ successClass: result.prediction });
});

module.exports = router;
