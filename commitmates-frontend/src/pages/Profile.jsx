import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';
import { Save, User as UserIcon } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    bio: '',
    college: '',
    branch: '',
    graduationYear: '',
    githubLink: '',
    experienceLevel: 'BEGINNER',
    availabilityStatus: 'AVAILABLE',
    skills: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    userAPI.getProfile().then(res => {
      const data = res.data;
      setFormData({
        bio: data.bio || '',
        college: data.college || '',
        branch: data.branch || '',
        graduationYear: data.graduationYear || '',
        githubLink: data.githubLink || '',
        experienceLevel: data.experienceLevel || 'BEGINNER',
        availabilityStatus: data.availabilityStatus || 'AVAILABLE',
        skills: data.skills ? data.skills.join(', ') : ''
      });
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
      };
      await userAPI.updateProfile(payload);
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage('Error updating profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-slate-400">Loading profile...</div>;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="glass-card p-8">
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-700/50">
          <div className="h-16 w-16 bg-primary-500/20 text-primary-400 rounded-full flex items-center justify-center">
            <UserIcon size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <p className="text-slate-400">{user?.email}</p>
          </div>
        </div>

        {message && (
          <div className={`p-4 rounded-lg mb-6 ${message.includes('Error') ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'bg-green-500/20 text-green-400 border border-green-500/50'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">College/University</label>
              <input type="text" className="input-field" value={formData.college} onChange={e => setFormData({...formData, college: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Branch/Major</label>
              <input type="text" className="input-field" value={formData.branch} onChange={e => setFormData({...formData, branch: e.target.value})} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
             <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Experience Level</label>
              <select className="input-field" value={formData.experienceLevel} onChange={e => setFormData({...formData, experienceLevel: e.target.value})}>
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Availability</label>
              <select className="input-field" value={formData.availabilityStatus} onChange={e => setFormData({...formData, availabilityStatus: e.target.value})}>
                <option value="AVAILABLE">Available for Projects</option>
                <option value="BUSY">Currently Busy</option>
                <option value="IN_PROJECT">Already in a Team</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Tech Stack / Skills (comma separated)</label>
            <input type="text" className="input-field" placeholder="e.g. React, Java, Spring Boot, MySQL" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} />
            <p className="text-xs text-slate-500 mt-1">This helps our AI match you with the right projects and teammates.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Bio / Interests</label>
            <textarea className="input-field h-24" placeholder="Tell us about yourself and what you're interested in building..." value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})}></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">GitHub Profile Link</label>
            <input type="url" className="input-field" placeholder="https://github.com/yourusername" value={formData.githubLink} onChange={e => setFormData({...formData, githubLink: e.target.value})} />
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" disabled={saving} className="btn-primary flex items-center gap-2 px-8">
              <Save size={18} /> {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
