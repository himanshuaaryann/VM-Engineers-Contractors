import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const Process: React.FC = () => {
  const steps = [
    { num: '01', title: 'Consultation', desc: 'In-depth analysis of project requirements, feasibility, and strategic objectives.' },
    { num: '02', title: 'Planning', desc: 'Comprehensive blueprinting, resource allocation, and timeline development.' },
    { num: '03', title: 'Engineering', desc: 'Rigorous structural design and technical specifications by expert engineers.' },
    { num: '04', title: 'Construction', desc: 'Precision execution using advanced methodologies and premium materials.' },
    { num: '05', title: 'Quality Control', desc: 'Stringent multi-tier inspections ensuring compliance with global standards.' },
    { num: '06', title: 'Project Delivery', desc: 'Timely handover with complete documentation and operational readiness.' },
  ];

  return (
    <section className="py-24 md:py-32 bg-background border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="Our Execution Methodology" 
          subtitle="The Process"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8 mt-16 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[2.5rem] left-[10%] right-[10%] h-[1px] border-t-2 border-dashed border-gray-300 z-0" />
          <div className="hidden lg:block absolute top-[18.5rem] left-[10%] right-[10%] h-[1px] border-t-2 border-dashed border-gray-300 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-lg mb-6 group hover:border-accent hover:bg-primary transition-all duration-300">
                <span className="text-2xl font-serif font-bold text-primary group-hover:text-accent transition-colors duration-300">
                  {step.num}
                </span>
              </div>
              <h4 className="text-xl font-bold text-primary mb-3">{step.title}</h4>
              <p className="text-secondary max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
