import React from 'react';
import { motion } from 'framer-motion';

const FoundersMessage: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="bg-background border border-gray-200 p-8 md:p-16 rounded-sm relative shadow-sm">
          {/* Decorative Quote */}
          <div className="absolute top-0 left-10 -translate-y-1/2 bg-white px-4">
            <span className="text-6xl text-accent font-serif">"</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-2xl md:text-4xl font-serif font-bold text-primary mb-6 leading-tight">
                  "Our vision is to build infrastructure that not only stands the test of time but also drives the economic growth of our nation. Quality and integrity remain the cornerstones of every foundation we lay."
                </h3>
                <div className="mt-8">
                  <h4 className="text-xl font-bold text-primary">V. M.</h4>
                  <p className="text-sm text-secondary uppercase tracking-widest mt-1">Founder & Managing Director</p>
                </div>
              </motion.div>
            </div>
            
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-8 border-white shadow-xl relative z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=2832&auto=format&fit=crop" 
                    alt="Founder" 
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent rounded-full -z-0" />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/10 rounded-full -z-0" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoundersMessage;
