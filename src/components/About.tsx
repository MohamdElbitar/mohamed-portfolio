import { SectionHeading } from "./SectionHeading";
import { Server, GraduationCap, BrainCircuit, Globe } from "lucide-react";
import { motion } from "motion/react";

const valueCards = [
  {
    title: "Backend Engineering",
    icon: Server,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Technical Education",
    icon: GraduationCap,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    title: "Machine Learning Research",
    icon: BrainCircuit,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Community Contribution",
    icon: Globe,
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  }
];

export function About() {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading title="About" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-zinc-400 leading-relaxed text-lg"
          >
            <p>
              I am a Senior Backend Engineer with more than six years of experience building enterprise web applications, RESTful APIs, scalable database architectures, and secure backend systems.
            </p>
            <p>
              My main expertise is PHP and Laravel, supported by strong experience in PostgreSQL, MySQL, Redis, Docker, Linux, AWS, API security, caching, performance optimization, and distributed systems.
            </p>
            <p>
              Alongside my engineering career, I have more than seven years of academic and teaching experience. I have taught programming, object-oriented programming, algorithms, data structures, web development, machine learning, and artificial intelligence.
            </p>
            <p>
              I completed the preliminary M.Sc. studies in Computer Science at Alexandria University and completed my research paper, which is currently in the publication process. My research focuses on Machine Learning, Transformer models, Prior-Data Fitted Networks, meta-learning, and semi-supervised learning.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {valueCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm hover:border-zinc-700 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl ${card.bg} ${card.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-200">{card.title}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
