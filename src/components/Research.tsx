import { SectionHeading } from "./SectionHeading";
import { motion } from "motion/react";
import { FileText, Network } from "lucide-react";

export function Research() {
  return (
    <section className="py-24 bg-zinc-950/50 border-t border-zinc-900 overflow-hidden relative" id="research">
      {/* Abstract Background Node Visualization */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10 pointer-events-none hidden lg:block">
        <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none">
          <g stroke="currentColor" strokeWidth="1" className="text-purple-500">
            <line x1="50" y1="100" x2="200" y2="200" />
            <line x1="200" y1="200" x2="350" y2="100" />
            <line x1="50" y1="300" x2="200" y2="200" />
            <line x1="200" y1="200" x2="350" y2="300" />
            <line x1="200" y1="50" x2="200" y2="200" />
            <line x1="200" y1="350" x2="200" y2="200" />
          </g>
          <g fill="currentColor" className="text-purple-400">
            <circle cx="50" cy="100" r="4" />
            <circle cx="350" cy="100" r="4" />
            <circle cx="50" cy="300" r="4" />
            <circle cx="350" cy="300" r="4" />
            <circle cx="200" cy="50" r="4" />
            <circle cx="200" cy="350" r="4" />
            <circle cx="200" cy="200" r="8" className="text-white" />
          </g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <SectionHeading title="Machine Learning Research" />
        
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-6">
              <Network className="w-4 h-4" />
              M.Sc. Researcher in Computer Science
            </div>
            
            <h3 className="text-2xl font-bold text-zinc-100 mb-2">Alexandria University</h3>
            
            <div className="mt-8 space-y-6">
              <div>
                <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-3">Research Focus</h4>
                <ul className="flex flex-wrap gap-2">
                  {["Meta-learning", "Semi-supervised learning", "Transformer models", "Prior-Data Fitted Networks", "ML for clustering & classification"].map(topic => (
                    <li key={topic} className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-300 font-mono">
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-900/50 border border-zinc-800"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-1">Featured Paper</h4>
                <h3 className="text-xl font-bold text-zinc-100 leading-snug mb-4">
                  Meta Learning for Clustering Using Transformer-Based Prior Data Fitted Networks
                </h3>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-medium uppercase tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                  Completed & Under Publication Review
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
