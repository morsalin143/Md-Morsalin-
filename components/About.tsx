
import React from 'react';
import { SKILLS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-cyan-500/20 grayscale hover:grayscale-0 transition-all duration-500">
              <img 
                src="https://picsum.photos/seed/designer/600/800" 
                alt="The Designer" 
                className="w-full h-auto"
              />
            </div>
            {/* Decorative background blocks */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-full -translate-x-1/2 w-full h-px bg-gradient-to-r from-cyan-500/50 to-transparent hidden lg:block"></div>
          </div>

          <div className="lg:w-1/2">
            <p className="text-cyan-400 font-mono tracking-widest uppercase mb-4 text-sm">About Me</p>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
              A PASSION FOR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">VISUAL PERFECTION</span>
            </h2>
            <div className="space-y-6 text-slate-400 font-light text-lg leading-relaxed">
              <p>
                Hello, I'm a multi-disciplinary designer specializing in digital experiences that are both beautiful and functional. With over 8 years of experience, I've worked with startups and global brands to redefine their visual presence.
              </p>
              <p>
                My philosophy is simple: Design is not just how it looks, but how it works and feels. I combine data-driven insights with creative intuition to build brands that stand the test of time.
              </p>
            </div>

            <div className="mt-12">
              <h4 className="text-white font-bold mb-6 flex items-center">
                <span className="w-8 h-px bg-cyan-500 mr-4"></span>
                CORE CAPABILITIES
              </h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-slate-950 text-slate-300 text-xs font-mono rounded-lg border border-slate-800 hover:border-cyan-500 hover:text-cyan-400 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-12 flex space-x-8">
              <div className="text-center md:text-left">
                <p className="text-3xl font-black text-white">120+</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Projects Done</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-3xl font-black text-white">45</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Happy Clients</p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-3xl font-black text-white">12</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Awards Won</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
