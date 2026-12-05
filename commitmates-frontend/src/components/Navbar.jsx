import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Code2, LogOut, User as UserIcon } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="glass-card mb-8 px-6 py-4 flex items-center justify-between sticky top-4 z-50">
      <Link to="/" className="flex items-center gap-2 text-primary-500 hover:text-primary-400 transition-colors">
        <Code2 size={28} />
        <span className="text-xl font-bold tracking-tight text-white">Commit<span className="text-primary-500">Mates</span></span>
      </Link>
      
      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link to="/dashboard" className="text-slate-300 hover:text-white font-medium transition-colors">Dashboard</Link>
            <Link to="/projects" className="text-slate-300 hover:text-white font-medium transition-colors">Projects</Link>
            <div className="h-6 w-px bg-slate-700"></div>
            <div className="flex items-center gap-4">
              <Link to="/profile" className="flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors">
                <div className="h-8 w-8 bg-primary-500/20 text-primary-400 rounded-full flex items-center justify-center">
                  <UserIcon size={16} />
                </div>
                <span>Hi, {user.name}</span>
              </Link>
              <button onClick={handleLogout} className="text-slate-400 hover:text-red-400 transition-colors" title="Log Out">
                <LogOut size={20} />
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="text-slate-300 hover:text-white font-medium transition-colors">Log In</Link>
            <Link to="/register" className="btn-primary">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
