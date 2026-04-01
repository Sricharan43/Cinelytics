import React, { useState } from 'react';
import axios from 'axios';
import { PlayCircle, Loader2, Sparkles, TrendingDown, Flame } from 'lucide-react';

export default function MoviePrediction() {
  const [formData, setFormData] = useState({
    budget: '',
    rating: '',
    industry: 'Bollywood',
    genre: 'Action',
    director: '',
    cast: ''
  });
  
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const industries = ['Bollywood', 'Tollywood', 'Kollywood', 'Mollywood'];
  const genres = ['Action', 'Romance', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Sci-Fi'];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);
    setError('');

    try {
      const res = await axios.post('http://localhost:5001/api/predict-success', formData);
      setPrediction(res.data.successClass);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to predict. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const getResultUI = () => {
    if (!prediction) return null;
    if (prediction === 'Blockbuster') {
      return (
        <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 p-6 rounded-xl flex items-center justify-center space-x-3 text-yellow-400 font-bold text-2xl animate-in zoom-in duration-300">
          <Sparkles className="w-8 h-8" />
          <span>Blockbuster!</span>
        </div>
      );
    }
    if (prediction === 'Hit') {
      return (
        <div className="bg-gradient-to-r from-emerald-500/20 to-green-500/20 border border-emerald-500/50 p-6 rounded-xl flex items-center justify-center space-x-3 text-emerald-400 font-bold text-2xl animate-in zoom-in duration-300">
          <Flame className="w-8 h-8" />
          <span>Hit Movie</span>
        </div>
      );
    }
    return (
      <div className="bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-500/50 p-6 rounded-xl flex items-center justify-center space-x-3 text-red-400 font-bold text-2xl animate-in zoom-in duration-300">
        <TrendingDown className="w-8 h-8" />
        <span>Flop</span>
      </div>
    );
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="text-center pb-6 border-b border-slate-800">
        <PlayCircle className="w-12 h-12 text-blue-500 mx-auto mb-4" />
        <h2 className="text-4xl font-bold tracking-tight">Success Predictor</h2>
        <p className="text-slate-400 mt-2">Powered by Random Forest ML Model.</p>
      </header>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Budget (in Crores)</label>
              <input
                type="number"
                name="budget"
                required
                value={formData.budget}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. 50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Expected Rating (1-10)</label>
              <input
                type="number"
                step="0.1"
                max="10"
                min="1"
                name="rating"
                required
                value={formData.rating}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. 7.5"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Industry</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Genre</label>
              <select
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {genres.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Director Name</label>
            <input
              type="text"
              name="director"
              required
              value={formData.director}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. S. S. Rajamouli"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Lead Cast (Comma separated)</label>
            <input
              type="text"
              name="cast"
              required
              value={formData.cast}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Prabhas, Rana Daggubati"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Run Inference</span>}
          </button>
        </form>
      </div>
      
      {error && <div className="text-red-400 text-center">{error}</div>}
      
      <div className="mt-8">
        {getResultUI()}
      </div>
    </div>
  );
}
