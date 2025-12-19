
import React from 'react';
import { PROJECTS } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="work" className="py-32 bg-slate-950 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4">SELECTED WORK</h2>
            <div className="h-1 w-24 bg-cyan-500"></div>
          </div>
          <p className="text-slate-400 max-w-md font-light">
            A curated collection of projects where strategy meets craft. Every pixel tells a story.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 transition-all hover:border-cyan-500/50"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <p className="text-cyan-400 text-xs font-mono mb-2 uppercase tracking-widest">{project.category}</p>
                <h3 className="text-white text-2xl font-bold mb-2">{project.title}</h3>
                <p className="text-slate-300 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity delay-100">{project.description}</p>
                
                <button className="mt-6 w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center text-slate-950 self-start transition-transform hover:rotate-45">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
              </div>

              {/* Static overlay for mobile touch visibility */}
              <div className="md:hidden p-6">
                <p className="text-cyan-400 text-[10px] font-mono mb-1 uppercase tracking-widest">{project.category}</p>
                <h3 className="text-white text-xl font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="px-12 py-4 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all rounded-full uppercase text-xs font-bold tracking-widest">
            Load More Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
