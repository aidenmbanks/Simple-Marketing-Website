import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "This Studio Site",
    category: "META",
    description: "Meta-reference for high-perf architecture",
  },
  {
    title: "SMPL MKTG",
    category: "SMPL",
    description: "Custom marketing & production ecosystem",
  },
  {
    title: "KipTraq Scale",
    category: "KIP",
    description: "Enterprise-level automated CRM sequences",
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="pt-8 border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-10 md:px-[60px]">
        <div className="flex justify-between items-center mb-5">
          <h4 className="uppercase text-xs font-bold tracking-[0.1em] text-[#9CA3AF]">Proof of Work</h4>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-xs font-bold text-brand-accent flex items-center gap-1 hover:opacity-80 transition-all"
          >
            View All <ExternalLink className="w-3 h-3" />
          </motion.button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-[50px] h-[50px] bg-[#F3F4F6] rounded-lg flex items-center justify-center font-bold text-[#9CA3AF] text-[10px] text-center shrink-0">
                {project.category}
              </div>
              <div className="flex-1">
                <h5 className="text-sm font-semibold mb-0.5">{project.title}</h5>
                <p className="text-xs text-brand-text-muted">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
