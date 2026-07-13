import { SectionHeading } from "./SectionHeading";
import { experience } from "../data/experience";
import { motion } from "motion/react";

export function Experience() {
  return (
    <section className="py-24 bg-zinc-950/50 border-t border-zinc-900" id="experience">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Professional Experience" align="center" />
        
        <div className="mt-16 space-y-12">
          {experience.map((job, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 md:gap-8 items-start">
                {/* Desktop Date */}
                <div className="hidden md:block col-span-1 text-sm font-medium text-zinc-500 mt-1 uppercase tracking-wider">
                  {job.date}
                </div>
                
                <div className="md:col-span-3 relative pb-12 border-l border-zinc-800 md:border-transparent md:pb-0 md:pl-8">
                  {/* Timeline Dot */}
                  <div className="absolute left-[-5px] md:left-[-5px] top-1.5 w-2 h-2 rounded-full bg-cyan-500 ring-4 ring-zinc-950" />
                  
                  {/* Mobile Date */}
                  <div className="md:hidden text-sm font-medium text-cyan-400 mb-2">
                    {job.date}
                  </div>
                  
                  <h3 className="text-xl font-bold text-zinc-100">{job.role}</h3>
                  <h4 className="text-lg font-medium text-zinc-400 mb-4">{job.company}</h4>
                  
                  <ul className="space-y-3">
                    {job.points.map((point, i) => (
                      <li key={i} className="text-zinc-400 leading-relaxed text-base flex gap-3">
                        <span className="text-cyan-500/50 mt-1.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
