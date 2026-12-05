import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Zap, Search } from 'lucide-react';

export default function Landing() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center animate-fade-in">
      
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20 text-sm font-medium mb-8">
        <Zap size={16} /> <span>AI-Powered Teammate Matching</span>
      </div>

      <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
        Build great projects with <br className="hidden md:block"/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-600">
          the perfect team.
        </span>
      </h1>
      
      <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl">
        CommitMates uses intelligent matching algorithms to pair you with students who complement your skills and share your interests for hackathons and academic projects.
      </p>

      <div className="flex gap-4 mb-20">
        <Link to="/register" className="btn-primary text-lg px-8 py-3">Get Started for Free</Link>
        <Link to="/login" className="btn-secondary text-lg px-8 py-3 bg-slate-800 border border-slate-700">Login to Account</Link>
      </div>

      <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl animate-slide-up">
        {[
          { icon: <Search size={24}/>, title: "Find Projects", desc: "Browse through hundreds of student project ideas looking for your exact skill set." },
          { icon: <Users size={24}/>, title: "Form Squads", desc: "Send and receive team requests seamlessly. Manage your squad from a single dashboard." },
          { icon: <Zap size={24}/>, title: "Smart Matches", desc: "Our AI algorithm suggests the best teammates based on complementary skills and experience." }
        ].map((feature, idx) => (
          <div key={idx} className="glass-card p-6 text-left hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-primary-500/20 text-primary-400 p-3 rounded-lg inline-block mb-4">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
