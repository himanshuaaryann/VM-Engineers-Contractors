import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Shield, Clock, Award, HardHat, ThumbsUp, Activity, Users, Settings } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    { title: '25+ Years Experience', icon: Clock },
    { title: 'Engineering Expertise', icon: Settings },
    { title: 'Quality Assurance', icon: Award },
    { title: 'Timely Project Delivery', icon: Activity },
    { title: 'Professional Workforce', icon: Users },
    { title: 'Safety First Approach', icon: Shield },
    { title: 'Client Satisfaction', icon: ThumbsUp },
    { title: 'Modern Practices', icon: HardHat },
  ];

  return (
    <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] border-[40px] border-white rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] border-[30px] border-accent rounded-full translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <SectionHeading 
              title="Why Industry Leaders Partner With Us" 
              subtitle="The VM Advantage"
              light
            />
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-white/80 mb-10 leading-relaxed font-light"
            >
              When it comes to monumental construction and intricate civil engineering, there is no substitute for experience. We bring decades of proven expertise, uncompromising quality standards, and a professional workforce capable of executing the most demanding infrastructure projects in the country.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-6"
            >
              <div className="w-24 h-24 border border-white/20 flex flex-col items-center justify-center bg-white/5 backdrop-blur-sm">
                <span className="text-3xl font-serif font-bold text-accent">ISO</span>
                <span className="text-[10px] uppercase tracking-widest text-white mt-1">Certified</span>
              </div>
              <div className="w-24 h-24 border border-white/20 flex flex-col items-center justify-center bg-white/5 backdrop-blur-sm">
                <span className="text-3xl font-serif font-bold text-accent">100%</span>
                <span className="text-[10px] uppercase tracking-widest text-white mt-1">Compliance</span>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 md:gap-6">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white/5 border border-white/10 p-6 backdrop-blur-sm hover:bg-white/10 transition-colors flex items-start gap-4"
                >
                  <div className="mt-1">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="text-white font-medium text-sm md:text-base">{reason.title}</h4>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
