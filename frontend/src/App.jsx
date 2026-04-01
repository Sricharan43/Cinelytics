import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Clapperboard, Film, PlayCircle } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import BestActors from './pages/BestActors';
import GenreProfitability from './pages/GenreProfitability';
import DirectorSuccess from './pages/DirectorSuccess';
import MoviePrediction from './pages/MoviePrediction';

function Sidebar() {
  const location = useLocation();
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Best Actors', path: '/actors', icon: Users },
    { name: 'Genre Profits', path: '/genres', icon: Clapperboard },
    { name: 'Top Directors', path: '/directors', icon: Film },
    { name: 'ML Predictor', path: '/predict', icon: PlayCircle },
  ];

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col min-h-screen fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          Cinelytics
        </h1>
        <p className="text-sm text-slate-400 mt-1">Indian Movie Analytics</p>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                  ? 'bg-blue-600/20 text-blue-400 font-medium' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="flex bg-slate-950 min-h-screen text-slate-200">
        <Sidebar />
        <main className="ml-64 flex-1 p-8 overflow-auto min-h-screen">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/actors" element={<BestActors />} />
            <Route path="/genres" element={<GenreProfitability />} />
            <Route path="/directors" element={<DirectorSuccess />} />
            <Route path="/predict" element={<MoviePrediction />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
