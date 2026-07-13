import { SectionHeading } from "./SectionHeading";
import { projects } from "../data/projects";
import { Github, ExternalLink, Lock } from "lucide-react";
import { motion } from "motion/react";

export function Projects() {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="projects">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="A selection of enterprise applications and backend systems I've developed." 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col h-full p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                {project.commercial && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                    <Lock className="w-3 h-3" />
                    Commercial
                  </span>
                )}
              </div>
              
              <p className="text-zinc-400 mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="mb-8 flex flex-wrap gap-2">
                {project.technology.map(tech => (
                  <span key={tech} className="px-2.5 py-1 text-xs font-mono text-zinc-300 bg-zinc-800 rounded">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-zinc-800/50">
                {project.github ? (
                  <>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg transition-colors border border-zinc-700"
                    >
                      <Github className="w-4 h-4" />
                      View Source
                    </a>
                    <button className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white px-4 py-2 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                      Details
                    </button>
                  </>
                ) : (
                  <div className="text-sm text-zinc-500 font-medium italic">
                    {project.privateDetails || "Proprietary System"}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
