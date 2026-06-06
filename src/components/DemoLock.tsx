import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock } from 'lucide-react';

interface Props {
  isVisible: boolean;
}

const DemoLock: React.FC<Props> = ({ isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xl"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 md:p-16 max-w-2xl mx-4 text-center shadow-2xl rounded-sm"
          >
            <div className="w-20 h-20 mx-auto mb-8 bg-accent/20 border border-accent/40 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-accent" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 tracking-wide">
              DEMO VERSION
            </h2>
            
            <div className="h-1 w-16 bg-accent mx-auto mb-8" />
            
            <p className="text-lg md:text-xl text-white/90 mb-4 font-light leading-relaxed">
              This premium engineering website has been created exclusively for presentation purposes.
            </p>
            <p className="text-white/70 mb-10 leading-relaxed max-w-lg mx-auto">
              Unlock the complete experience to explore all sections, advanced features, project showcases and lead generation systems.
            </p>
            
            <button className="px-10 py-5 bg-accent text-primary font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors duration-300 w-full sm:w-auto">
              Request Full Access
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DemoLock;
