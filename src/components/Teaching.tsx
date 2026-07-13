import { SectionHeading } from "./SectionHeading";
import { Users, BookOpen, Code, Terminal } from "lucide-react";
import { motion } from "motion/react";

const institutions = [
  "Alamein International University",
  "National Egyptian E-Learning University",
  "Alexandria University",
  "Route Academy"
];

const topics = [
  "Programming Fundamentals",
  "PHP and Laravel",
  "Object-Oriented Programming",
  "Data Structures",
  "Algorithms",
  "Databases",
  "Web Development",
  "Software Engineering",
  "Machine Learning",
  "Artificial Intelligence"
];

export function Teaching() {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="teaching">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading 
          title="Teaching & Mentoring" 
          subtitle="Transforming complex technical concepts into practical learning experiences."
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-8">
              <h3 className="flex items-center gap-3 text-xl font-bold text-zinc-100 mb-6">
                <BookOpen className="w-6 h-6 text-emerald-400" />
                Institutions
              </h3>
              <ul className="space-y-4">
                {institutions.map(inst => (
                  <li key={inst} className="flex items-center gap-3 text-zinc-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                    {inst}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-900/10 border border-emerald-900/30 rounded-2xl p-8">
              <p className="text-emerald-100/80 leading-relaxed font-medium">
                "I enjoy transforming complex technical concepts into practical, understandable learning experiences. I can contribute through coding workshops, mentoring, digital-skills training, curriculum support, and technology-focused community programs."
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800 rounded-2xl p-8"
          >
            <h3 className="flex items-center gap-3 text-xl font-bold text-zinc-100 mb-8">
              <Code className="w-6 h-6 text-blue-400" />
              Core Curriculum Topics
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topics.map((topic, index) => (
                <div key={topic} className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/30 border border-zinc-700/30 text-zinc-300">
                  <Terminal className="w-4 h-4 text-zinc-500" />
                  <span className="text-sm font-medium">{topic}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
