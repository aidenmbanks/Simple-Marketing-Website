import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-10 md:px-[60px] h-20 flex items-center justify-between">
        <div className="flex items-center gap-[10px]">
          <div className="w-3 h-3 bg-brand-accent rounded-full" />
          <span className="font-bold text-xl text-brand-text-heading">Main Street Digital</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-brand-text-main hover:text-brand-accent transition-colors">Solutions</a>
          <a href="#portfolio" className="text-sm font-medium text-brand-text-muted hover:text-brand-text-main transition-colors">Case Studies</a>
          <a href="#" className="text-sm font-medium text-brand-text-muted hover:text-brand-text-main transition-colors">Process</a>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-accent text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-button hover:opacity-90 transition-all"
          >
            Get Started
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
