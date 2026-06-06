import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeading: React.FC<Props> = ({ title, subtitle, centered = false, light = false }) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        {subtitle && (
          <p className={`text-sm md:text-base font-semibold tracking-widest uppercase mb-4 ${light ? 'text-accent' : 'text-primary'}`}>
            {subtitle}
          </p>
        )}
        <h2 className={`text-3xl md:text-5xl font-serif font-bold leading-tight ${light ? 'text-white' : 'text-primary'}`}>
          {title}
        </h2>
        <div className={`mt-6 h-1 w-20 bg-accent ${centered ? 'mx-auto' : ''}`} />
      </motion.div>
    </div>
  );
};

export default SectionHeading;
