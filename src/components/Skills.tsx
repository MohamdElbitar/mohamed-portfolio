import { SectionHeading } from "./SectionHeading";
import { skills } from "../data/skills";
import { motion } from "motion/react";

export function Skills() {
  return (
    <section className="py-24 bg-zinc-950/50 border-t border-zinc-900" id="skills">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading 
          title="Technical Expertise" 
          subtitle="Tools and technologies I use to build scalable systems." 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800 backdrop-blur-sm"
            >
              <h3 className="text-xl font-semibold text-zinc-100 mb-6 pb-4 border-b border-zinc-800/50">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 text-sm font-medium rounded-md bg-zinc-800/50 text-zinc-300 border border-zinc-700/50 hover:bg-zinc-700 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
