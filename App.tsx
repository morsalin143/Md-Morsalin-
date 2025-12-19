
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import About from './components/About';
import AiAssistant from './components/AiAssistant';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-400">
      <Navbar />
      
      <main>
        <Hero />
        <Gallery />
        <About />
        <AiAssistant />
        <Contact />
      </main>

      <footer className="py-12 border-t border-slate-900 bg-slate-950">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} NEONFLOW DESIGN. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8 text-sm text-slate-500 uppercase font-mono">
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Cookies</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Terms</a>
          </div>
        </div>
      </footer>

      {/* Custom Scroll Indicator */}
      <div className="fixed top-0 left-0 h-1 bg-cyan-500 z-[100] transition-all" id="scroll-bar" style={{ width: '0%' }}></div>

      <script>{`
        window.addEventListener('scroll', () => {
          const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
          const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const scrolled = (winScroll / height) * 100;
          document.getElementById('scroll-bar').style.width = scrolled + '%';
        });
      `}</script>
    </div>
  );
};

export default App;
