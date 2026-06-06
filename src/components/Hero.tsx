import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-primary">
      {/* Background Image with Parallax & Ken Burns Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1541888081643-eb31df25fec4?q=80&w=2940&auto=format&fit=crop" 
          alt="Engineering & Construction" 
          className="w-full h-full object-cover animate-ken-burns opacity-80"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-accent" />
              <span className="text-accent tracking-[0.2em] uppercase font-semibold text-sm md:text-base">
                Engineering Excellence Since 2001
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.1] mb-8">
              Building Strong <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                Foundations for Tomorrow
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-12 font-light leading-relaxed border-l-2 border-accent pl-6">
              Delivering Civil Engineering, Construction, Infrastructure Development, Project Management and Contracting Solutions with Precision, Quality and Reliability.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="group relative px-8 py-4 bg-primary text-white overflow-hidden border border-primary flex items-center justify-center gap-3 transition-all hover:bg-white hover:text-primary hover:border-white">
                <span className="relative z-10 font-semibold tracking-wide uppercase text-sm">Explore Services</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="group px-8 py-4 bg-transparent text-white border border-white flex items-center justify-center gap-3 transition-all hover:bg-white/10">
                <span className="font-semibold tracking-wide uppercase text-sm">View Projects</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <span className="text-white/60 text-xs tracking-widest uppercase rotate-90 mb-8">Scroll</span>
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 64] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
