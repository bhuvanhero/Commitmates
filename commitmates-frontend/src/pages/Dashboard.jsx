import React, { useEffect, useState } from 'react';
import { userAPI, requestAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Star, Clock, Trophy, Check, X } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      userAPI.getMatches(),
      requestAPI.getIncoming(),
      requestAPI.getOutgoing()
    ]).then(([matchesRes, incomingRes, outgoingRes]) => {
      setMatches(matchesRes.data);
      setIncoming(incomingRes.data);
      setOutgoing(outgoingRes.data);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await requestAPI.updateStatus(id, status);
      setIncoming(incoming.map(req => req.id === id ? { ...req, status } : req));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in space-y-8">
      <header className="flex justify-between items-center bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
          <p className="text-slate-400">Here's your team building overview for today.</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center px-6 py-3 bg-slate-900 rounded-xl border border-slate-700">
            <div className="text-2xl font-bold text-primary-400">{matches.length}</div>
            <div className="text-sm text-slate-400">New Matches</div>
          </div>
        </div>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        <section className="glass-card p-6">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Star className="text-yellow-400" /> Recommended Teammates
          </h2>
          
          {loading ? (
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-4 py-1">
                <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-slate-700 rounded"></div>
                  <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          ) : matches.length > 0 ? (
            <div className="space-y-4">
              {matches.map(match => (
                <div key={match.id} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-xl border border-slate-700 hover:border-primary-500/50 transition-colors">
                  <div>
                    <h3 className="font-semibold text-lg">{match.name}</h3>
                    <p className="text-sm text-slate-400 flex flex-wrap gap-2 mt-1">
                      {match.skills?.slice(0, 3).map(skill => (
                        <span key={skill} className="px-2 py-0.5 bg-slate-800 rounded-md text-xs">{skill}</span>
                      ))}
                      {match.skills?.length > 3 && <span className="px-2 py-0.5 text-xs text-slate-500">+{match.skills.length - 3} more</span>}
                    </p>
                  </div>
                  <button className="p-2 text-primary-400 hover:bg-primary-500/20 rounded-lg transition-colors">
                    <UserPlus size={20} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
             <div className="text-center py-8 text-slate-400">
               <Trophy size={48} className="mx-auto mb-4 opacity-50" />
               <p>No matches yet. Add more skills to your profile to find teammates!</p>
             </div>
          )}
        </section>

        <section className="glass-card p-6">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <UserPlus className="text-blue-400" /> Team Requests
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-slate-300 mb-3 border-b border-slate-700/50 pb-2">Incoming Requests</h3>
              {incoming.length === 0 ? (
                <p className="text-sm text-slate-500 italic">No incoming requests right now.</p>
              ) : (
                <div className="space-y-3">
                  {incoming.map(req => (
                    <div key={req.id} className="p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <span className="font-semibold">{req.senderName}</span>
                          <span className="text-slate-400 text-sm"> wants to join </span>
                          <span className="font-medium text-primary-400">{req.projectTitle}</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded ${req.status === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' : req.status === 'ACCEPTED' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {req.status}
                        </span>
                      </div>
                      
                      {req.status === 'PENDING' && (
                        <div className="flex gap-2 mt-3">
                          <button onClick={() => handleUpdateStatus(req.id, 'ACCEPTED')} className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 py-1.5 rounded text-sm flex justify-center items-center gap-1 transition-colors">
                            <Check size={14} /> Accept
                          </button>
                          <button onClick={() => handleUpdateStatus(req.id, 'REJECTED')} className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 py-1.5 rounded text-sm flex justify-center items-center gap-1 transition-colors">
                            <X size={14} /> Decline
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="text-lg font-medium text-slate-300 mb-3 border-b border-slate-700/50 pb-2">My Requests</h3>
              {outgoing.length === 0 ? (
                <p className="text-sm text-slate-500 italic">You haven't sent any requests.</p>
              ) : (
                <div className="space-y-3">
                  {outgoing.map(req => (
                    <div key={req.id} className="p-3 bg-slate-900/50 rounded-lg border border-slate-700 flex justify-between items-center">
                      <div className="text-sm text-slate-300">
                        Requested to join <span className="font-medium text-primary-400">{req.projectTitle}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${req.status === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' : req.status === 'ACCEPTED' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                        {req.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
