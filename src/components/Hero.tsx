import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-[120px] pb-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 md:px-[60px] relative z-10">
        <div className="max-w-[680px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-[52px] font-extrabold tracking-[-0.03em] mb-5 leading-[1.1]">
              Modernize your business without the growing pains.
            </h1>
            <p className="text-lg text-[#4B5563] mb-7 leading-relaxed max-w-[580px]">
              Accessible, honest AI automations and digital custom solutions designed specifically for Main Street businesses looking to scale effortlessly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-accent text-white px-7 py-3.5 rounded-lg font-semibold text-base shadow-button hover:opacity-90 transition-all flex items-center justify-center gap-2 group"
              >
                Start Your Transformation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
