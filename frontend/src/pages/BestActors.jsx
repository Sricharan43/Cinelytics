import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowUpDown, Search, Star, Award, TrendingUp } from 'lucide-react';

export default function BestActors() {
  const [actors, setActors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'avgRevenue', direction: 'desc' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5001/api/actors/top')
      .then(res => {
        setActors(res.data);
        setFiltered(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = [...actors];
    
    // Filter
    if (search) {
      result = result.filter(a => a._id.toLowerCase().includes(search.toLowerCase()));
    }
    
    // Sort
    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    
    setFiltered(result);
  }, [search, sortConfig, actors]);

  const toggleSort = (key) => {
    let direction = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  if (loading) return <div className="text-center mt-20 text-slate-400">Loading Top Actors...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Best Actors in India</h2>
          <p className="text-slate-400 mt-1">Ranking based on revenue and success rate.</p>
        </div>
        <div className="mt-4 md:mt-0 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search actors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 w-full md:w-64 bg-slate-900 border border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </header>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-800/50 text-slate-300">
              <tr>
                <th className="px-6 py-4 font-semibold w-12">Rank</th>
                <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white" onClick={() => toggleSort('_id')}>
                  <div className="flex items-center space-x-2">
                    <span>Actor Name</span>
                    <ArrowUpDown className="w-4 h-4 text-slate-500" />
                  </div>
                </th>
                <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white" onClick={() => toggleSort('avgRating')}>
                  <div className="flex items-center space-x-2">
                    <span>Avg Rating</span>
                    <ArrowUpDown className="w-4 h-4 text-slate-500" />
                  </div>
                </th>
                <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white" onClick={() => toggleSort('avgRevenue')}>
                  <div className="flex items-center space-x-2">
                    <span>Avg Revenue</span>
                    <ArrowUpDown className="w-4 h-4 text-slate-500" />
                  </div>
                </th>
                <th className="px-6 py-4 font-semibold cursor-pointer hover:text-white" onClick={() => toggleSort('totalHits')}>
                  <div className="flex items-center space-x-2">
                    <span>Hits</span>
                    <ArrowUpDown className="w-4 h-4 text-slate-500" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((actor, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-400">#{idx + 1}</td>
                  <td className="px-6 py-4 font-medium text-blue-400 flex items-center space-x-2">
                    {idx < 3 && <Award className="w-4 h-4 text-yellow-500" />}
                    <span>{actor._id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span>{actor.avgRating.toFixed(1)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-emerald-400">
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>₹{Math.round(actor.avgRevenue).toLocaleString()} Cr</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">
                    {actor.totalHits} / {actor.totalMovies}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="p-8 text-center text-slate-500">No actors found matching that search.</div>
          )}
        </div>
      </div>
    </div>
  );
}
