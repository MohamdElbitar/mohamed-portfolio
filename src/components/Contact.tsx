import { SectionHeading } from "./SectionHeading";
import { Mail, Github, Linkedin, Download } from "lucide-react";
import { motion } from "motion/react";

export function Contact() {
  return (
    <section className="py-24 bg-zinc-950/50 border-t border-zinc-900" id="contact">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <SectionHeading title="Let's Build Something Meaningful" align="center" />
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-lg text-zinc-400 leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          Whether you are building a technology product, organizing an educational initiative, running a makerspace, or improving a community organization, I would be glad to discuss how I can contribute.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="mailto:mohamedezzat14995@gmail.com"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-zinc-950 font-semibold rounded-xl hover:bg-zinc-200 transition-colors"
          >
            <Mail className="w-5 h-5" />
            Email Me
          </a>
          
          <a 
            href="/Mohamed_Ezzat_Senior_Backend_CV.pdf"
            download
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-zinc-800 text-white font-semibold rounded-xl hover:bg-zinc-700 border border-zinc-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            Download CV
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 pt-12 border-t border-zinc-900 flex justify-center gap-6"
        >
          <a href="https://github.com/MohamdElbitar" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all">
            <Github className="w-6 h-6" />
            <span className="sr-only">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/mohamed-ahmed-elbitar-55b934103/" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all">
            <Linkedin className="w-6 h-6" />
            <span className="sr-only">LinkedIn</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
