import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, Trophy, ShieldCheck } from 'lucide-react';

const TrustBar: React.FC = () => {
  const stats = [
    { label: 'Years Experience', value: '25+', icon: Trophy },
    { label: 'Projects Completed', value: '500+', icon: Building2 },
    { label: 'Corporate Clients', value: '100+', icon: Users },
    { label: 'Quality Driven', value: 'Approach', icon: ShieldCheck },
  ];

  return (
    <div className="bg-primary border-b border-white/10 relative z-30 -mt-1">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex flex-col items-center text-center px-4"
              >
                <Icon className="w-8 h-8 text-accent mb-4 opacity-80" />
                <span className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">
                  {stat.value}
                </span>
                <span className="text-sm md:text-xs text-white/60 uppercase tracking-widest font-semibold">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
