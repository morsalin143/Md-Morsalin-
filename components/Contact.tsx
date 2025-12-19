
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
                HAVE A PROJECT <br />
                <span className="text-cyan-400">IN MIND?</span>
              </h2>
              <p className="text-slate-400 text-xl font-light mb-12 max-w-md">
                Whether you have a fully-fledged brief or just a raw idea, let's collaborate to build something exceptional.
              </p>
              
              <div className="space-y-8">
                <div>
                  <p className="text-cyan-400 font-mono text-xs uppercase tracking-[0.3em] mb-2">Email Me</p>
                  <a href="mailto:hello@neonflow.design" className="text-2xl text-white hover:text-cyan-400 transition-colors font-medium">hello@neonflow.design</a>
                </div>
                <div>
                  <p className="text-cyan-400 font-mono text-xs uppercase tracking-[0.3em] mb-2">Based In</p>
                  <p className="text-2xl text-white font-medium">London, UK & Remote</p>
                </div>
                <div className="flex space-x-6 pt-4">
                  <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">Instagram</a>
                  <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">Behance</a>
                  <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">Dribbble</a>
                  <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <form className="bg-slate-950 p-10 rounded-3xl border border-slate-800">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-slate-500 text-xs uppercase font-mono mb-2">Name</label>
                    <input type="text" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-slate-500 text-xs uppercase font-mono mb-2">Email</label>
                    <input type="email" className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-slate-500 text-xs uppercase font-mono mb-2">Subject</label>
                  <select className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors appearance-none">
                    <option>Branding Project</option>
                    <option>UI/UX Design</option>
                    <option>Motion Design</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="mb-10">
                  <label className="block text-slate-500 text-xs uppercase font-mono mb-2">Message</label>
                  <textarea rows={5} className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none" placeholder="Tell me about your vision..."></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black text-sm uppercase tracking-widest rounded-full hover:shadow-lg hover:shadow-cyan-500/20 transition-all transform active:scale-95">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
