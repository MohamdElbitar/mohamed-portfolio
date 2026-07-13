import { SectionHeading } from "./SectionHeading";
import { Globe, HeartHandshake, Leaf, Code2 } from "lucide-react";
import { motion } from "motion/react";

export function Volunteer() {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900" id="volunteer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionHeading 
            title="Technology for Meaningful Communities" 
          />
          <p className="text-lg text-zinc-400 leading-relaxed mb-12">
            I am interested in contributing my engineering, teaching, and research experience to international organizations, rural communities, FabLabs, makerspaces, educational centers, eco-villages, and nonprofit initiatives.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800"
          >
            <h3 className="text-xl font-bold text-zinc-100 mb-6 flex items-center gap-3">
              <HeartHandshake className="w-6 h-6 text-orange-400" />
              How I Can Support
            </h3>
            <ul className="space-y-4">
              {[
                "Building or improving websites and internal platforms",
                "Developing booking, membership, volunteer, or event-management systems",
                "Automating repetitive administrative workflows",
                "Supporting database and backend infrastructure",
                "Delivering programming and digital-skills workshops",
                "Mentoring students and junior developers",
                "Supporting technology, AI, and STEM initiatives",
                "Helping organizations improve their digital presence and operations"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-300">
                  <Code2 className="w-5 h-5 text-zinc-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-900/20 to-cyan-900/10 border border-blue-900/30">
              <h3 className="text-xl font-bold text-zinc-100 mb-4 flex items-center gap-3">
                <Leaf className="w-6 h-6 text-emerald-400" />
                Intersections
              </h3>
              <p className="text-zinc-300 leading-relaxed">
                I am particularly interested in opportunities that combine technology, education, community development, sustainability, and cultural exchange.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-cyan-950/30 border border-cyan-900/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col items-start gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-full">
                  <Globe className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Availability</h3>
                <p className="text-cyan-100/80 font-medium leading-relaxed">
                  Available for technical volunteering and international collaboration in Europe during 2026.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
