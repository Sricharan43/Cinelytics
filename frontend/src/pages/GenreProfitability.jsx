import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Target } from 'lucide-react';

export default function GenreProfitability() {
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5001/api/genres/profitability')
      .then(res => {
        setGenres(res.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#ef4444', '#06b6d4'];

  if (loading) return <div className="text-center mt-20 text-slate-400">Loading Genres...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <header className="pb-4 border-b border-slate-800">
        <h2 className="text-3xl font-bold tracking-tight">Genre Profitability</h2>
        <p className="text-slate-400 mt-1 flex items-center gap-2">
          <Target className="w-4 h-4 text-emerald-500" />
          Analyzing the most lucrative themes in Indian Cinema.
        </p>
      </header>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex-1 shadow-sm">
        <div className="h-full min-h-[500px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={genres}
              margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey="_id" 
                stroke="#94a3b8" 
                tick={{fill: '#94a3b8'}}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                stroke="#94a3b8"
                tickFormatter={(value) => `₹${value}Cr`}
              />
              <RechartsTooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{color: '#f8fafc'}}
                  formatter={(value) => `₹${Math.round(value).toLocaleString()} Cr`}
              />
              <Legend verticalAlign="top" height={36} />
              <Bar dataKey="avgProfit" name="Avg Net Profit" radius={[6, 6, 0, 0]}>
                {genres.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
