import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell
} from 'recharts';
import { Film, Globe, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalMovies: 0, totalIndustries: 0 });
  const [industries, setIndustries] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [industryRes, movieRes] = await Promise.all([
          axios.get('http://localhost:5001/api/industry/analysis'),
          axios.get('http://localhost:5001/api/movies/top-profitable')
        ]);
        setStats(industryRes.data.overview);
        setIndustries(industryRes.data.industries);
        // We simulate the scatter plot data just using some movies since returning 5000 records might be heavy.
        // Let's use the top profitable movies for the scatter plot, or a general dataset if available.
        // For scatter plot, we map budget vs revenue.
        setMovies(movieRes.data);
      } catch (err) {
        console.error("Error fetching dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const COLORS = ['#ef4444', '#3b82f6', '#f59e0b', '#10b981'];

  if (loading) return <div className="text-center mt-20 text-slate-400">Loading Dashboard...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold tracking-tight">Analytics Overview</h2>
        <p className="text-slate-400 mt-2">Comprehensive insights across Indian Cinema.</p>
      </header>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 bg-blue-500/10 p-8 rounded-full group-hover:scale-110 transition-transform">
            <Film className="w-8 h-8 text-blue-400" />
          </div>
          <p className="text-slate-400 font-medium">Total Movies Analyzed</p>
          <p className="text-4xl font-bold mt-2">{stats.totalMovies.toLocaleString()}</p>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 bg-indigo-500/10 p-8 rounded-full group-hover:scale-110 transition-transform">
            <Globe className="w-8 h-8 text-indigo-400" />
          </div>
          <p className="text-slate-400 font-medium">Industries Covered</p>
          <p className="text-4xl font-bold mt-2">{stats.totalIndustries}</p>
        </div>
        
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-6 rounded-2xl shadow-lg relative overflow-hidden">
          <TrendingUp className="w-8 h-8 text-white/50 absolute right-6 top-6" />
          <p className="text-blue-100 font-medium">Platform Status</p>
          <p className="text-4xl font-bold text-white mt-2">Live</p>
          <p className="text-sm text-blue-200 mt-2">Syncing with prediction engine</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Industry Chart */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Industry Comparison (Avg Revenue Cr)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="_id" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <RechartsTooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="avgRevenue" name="Revenue (Cr)" radius={[4, 4, 0, 0]}>
                  {industries.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
                <Bar dataKey="avgBudget" name="Budget (Cr)" fill="#475569" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget vs Revenue Scatter Plot */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Budget vs Revenue (Top Hits)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis type="number" dataKey="budget" name="Budget (Cr)" stroke="#94a3b8" />
                <YAxis type="number" dataKey="revenue" name="Revenue (Cr)" stroke="#94a3b8" />
                <RechartsTooltip 
                  cursor={{strokeDasharray: '3 3'}}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Scatter name="Movies" data={movies} fill="#8b5cf6" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
