import React, { useEffect, useState } from 'react';
import { projectAPI, requestAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, Plus, Users, Code, X, Send } from 'lucide-react';

export default function ProjectsBoard() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [teamMembers, setTeamMembers] = useState([]);
  const [newProject, setNewProject] = useState({ title: '', description: '', domain: '', requiredTeamSize: 2, requiredSkills: '' });
  const [loading, setLoading] = useState(false);
  const [outgoingRequests, setOutgoingRequests] = useState([]);
  
  const fetchProjects = () => {
    projectAPI.getAll()
      .then(res => setProjects(res.data))
      .catch(console.error);
      
    requestAPI.getOutgoing().then(res => setOutgoingRequests(res.data)).catch(console.error);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...newProject,
        requiredSkills: newProject.requiredSkills.split(',').map(s => s.trim()).filter(s => s)
      };
      await projectAPI.create(payload);
      setShowModal(false);
      setNewProject({ title: '', description: '', domain: '', requiredTeamSize: 2, requiredSkills: '' });
      fetchProjects(); // Refresh the list
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRequest = async (projectId) => {
    try {
      await requestAPI.sendRequest(projectId, "I would like to join this project!");
      fetchProjects();
    } catch (err) {
      alert(err.response?.data?.message || 'Error sending request');
    }
  };

  const handleViewTeam = async (project) => {
    setSelectedProject(project);
    try {
      const res = await projectAPI.getTeamMembers(project.id);
      setTeamMembers(res.data);
      setShowTeamModal(true);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.domain?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Project Board</h1>
          <p className="text-slate-400 mt-1">Discover projects looking for your skills</p>
        </div>
        
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <Plus size={20} /> Create Project
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search projects by title or domain..." 
            className="input-field pl-10"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Filter size={20} /> Filters
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <div key={project.id} className="glass-card p-6 flex flex-col hover:border-primary-500/50 transition-colors group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-xs font-semibold rounded-full">
                {project.domain || 'General'}
              </span>
              <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                {project.status}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary-400 transition-colors">{project.title}</h3>
            <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-grow">{project.description}</p>
            
            <div className="space-y-4 mt-auto">
              <div>
                <div className="text-xs text-slate-500 mb-2 flex items-center gap-1"><Code size={14}/> Required Skills</div>
                <div className="flex flex-wrap gap-2">
                  {project.requiredSkills?.map(skill => (
                    <span key={skill} className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-xs text-slate-300">
                      {skill}
                    </span>
                  ))}
                  {(!project.requiredSkills || project.requiredSkills.length === 0) && (
                    <span className="text-xs text-slate-500 italic">No specific skills listed</span>
                  )}
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Users size={16} /> {project.currentTeamSize || 0} / {project.requiredTeamSize} Joined
                </div>
                <div className="text-sm font-medium text-slate-300">
                  By {project.creatorName}
                </div>
              </div>
              
              {user?.id !== project.creatorId ? (
                <div className="pt-3">
                  {(() => {
                    const req = outgoingRequests.find(r => r.projectId === project.id);
                    if (req && req.status === 'ACCEPTED') {
                      return <button onClick={() => handleViewTeam(project)} className="w-full btn-secondary text-sm bg-blue-900/50 text-blue-400 opacity-100 border border-blue-800 flex items-center justify-center gap-2"><Users size={16}/> View Team Members</button>;
                    } else if (req && req.status === 'REJECTED') {
                      return <button disabled className="w-full btn-secondary text-sm bg-red-900/50 text-red-400 opacity-100 border border-red-800">Request Declined</button>;
                    } else if (req) {
                      return <button disabled className="w-full btn-secondary text-sm bg-slate-800 opacity-70">Request Sent</button>;
                    } else {
                      return (
                        <button onClick={() => handleJoinRequest(project.id)} className="w-full btn-primary text-sm flex items-center justify-center gap-2">
                          <Send size={16} /> Request to Join
                        </button>
                      );
                    }
                  })()}
                </div>
              ) : (
                <div className="pt-3">
                  <button onClick={() => handleViewTeam(project)} className="w-full btn-secondary text-sm flex items-center justify-center gap-2">
                    <Users size={16}/> View My Team
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="col-span-full text-center py-20 glass-card">
            <p className="text-xl text-slate-400">No projects found matching your search.</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-2xl bg-slate-900 border border-slate-700 animate-slide-up shadow-2xl">
            <div className="flex justify-between items-center p-6 border-b border-slate-700/50">
              <h2 className="text-2xl font-bold">Create New Project</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleCreateProject} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Project Title</label>
                <input type="text" required className="input-field" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} placeholder="E.g. Study Buddy Matching App" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
                <textarea required className="input-field h-24" value={newProject.description} onChange={e => setNewProject({...newProject, description: e.target.value})} placeholder="Describe what you want to build..."></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Domain/Category</label>
                  <input type="text" className="input-field" value={newProject.domain} onChange={e => setNewProject({...newProject, domain: e.target.value})} placeholder="E.g. Web Dev, AI, Web3" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Required Team Size</label>
                  <input type="number" min="1" max="10" className="input-field" value={newProject.requiredTeamSize} onChange={e => setNewProject({...newProject, requiredTeamSize: parseInt(e.target.value)})} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Required Skills (Comma separated)</label>
                <input type="text" className="input-field" value={newProject.requiredSkills} onChange={e => setNewProject({...newProject, requiredSkills: e.target.value})} placeholder="E.g. React, Node.js, Python" />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-700/50">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={loading} className="btn-primary">{loading ? 'Creating...' : 'Create Project'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showTeamModal && selectedProject && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-2xl bg-slate-900 border border-slate-700 animate-slide-up shadow-2xl flex flex-col max-h-[80vh]">
            <div className="flex justify-between items-center p-6 border-b border-slate-700/50">
              <h2 className="text-2xl font-bold">{selectedProject.title} - Team</h2>
              <button onClick={() => setShowTeamModal(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {teamMembers.map(member => (
                <div key={member.id} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                  <div>
                    <h3 className="font-bold text-lg text-white flex items-center gap-2">
                      {member.name} 
                      {member.id === selectedProject.creatorId && <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-0.5 rounded">Creator</span>}
                    </h3>
                    <p className="text-sm text-slate-400">{member.bio || "No bio provided"}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {member.skills?.map((s, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-300">{s}</span>
                      ))}
                    </div>
                  </div>
                  {member.githubLink && (
                    <a href={member.githubLink} target="_blank" rel="noreferrer" className="text-sm text-blue-400 hover:underline shrink-0">
                      GitHub Profile
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
