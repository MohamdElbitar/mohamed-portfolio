import { motion } from "motion/react";
import { ArrowRight, Download, Mail, Github, Linkedin, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden" id="hero">
      {/* Background visual elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]" />
        
        {/* Abstract Developer Visual */}
        <div className="absolute right-10 lg:right-32 top-1/2 -translate-y-1/2 opacity-20 hidden lg:block">
          <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.path 
              d="M100 100 L300 100 L300 300 L100 300 Z" 
              stroke="currentColor" strokeWidth="2" strokeDasharray="5 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="text-cyan-500"
            />
            <motion.circle 
              cx="100" cy="100" r="8" fill="currentColor" 
              className="text-cyan-400"
            />
            <motion.circle 
              cx="300" cy="100" r="8" fill="currentColor" 
              className="text-blue-500"
            />
            <motion.circle 
              cx="300" cy="300" r="8" fill="currentColor" 
              className="text-indigo-500"
            />
            <motion.circle 
              cx="100" cy="300" r="8" fill="currentColor" 
              className="text-cyan-600"
            />
            
            <motion.path 
              d="M50 200 L350 200 M200 50 L200 350" 
              stroke="currentColor" strokeWidth="1" strokeDasharray="4 8"
              className="text-zinc-600"
            />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Open to technical volunteering & senior opportunities
            </div> */}
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
              Mohamed Ahmed <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Ezzat</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-medium text-zinc-300 mb-8">
              Senior Backend Engineer & Computer Science Educator
            </h2>
            
            <p className="text-lg text-zinc-400 mb-10 leading-relaxed max-w-2xl">
              I design scalable backend systems, teach computer science, and explore machine learning research. I am interested in contributing my technical and educational experience to meaningful international communities, innovation labs, makerspaces, and nonprofit initiatives.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a 
                href="#projects" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-zinc-950 font-medium rounded-lg hover:bg-zinc-200 transition-colors"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="/Mohamed_Ezzat_Senior_Backend_CV.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 text-white font-medium rounded-lg hover:bg-zinc-700 border border-zinc-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-white font-medium rounded-lg hover:bg-zinc-900 border border-zinc-800 transition-colors"
              >
                Contact Me
              </a>
            </div>

            <div className="flex items-center gap-6 text-zinc-400">
              <a href="https://github.com/MohamdElbitar" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/mohamed-ahmed-elbitar-55b934103/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:mohamedezzat14995@gmail.com" className="hover:text-white transition-colors" aria-label="Email">
                <Mail className="w-6 h-6" />
              </a>
              <div className="flex items-center gap-2 ml-4 text-sm border-l border-zinc-800 pl-6">
                <MapPin className="w-4 h-4" />
                Alexandria, Egypt
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
