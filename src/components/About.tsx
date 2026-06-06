import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    'Experienced engineering team',
    'Professional project execution',
    'Quality construction standards',
    'Infrastructure expertise',
    'Long-term client relationships',
    'Reliable project delivery',
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Images */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-4/5"
            >
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2662&auto=format&fit=crop" 
                alt="Corporate Architecture" 
                className="w-full h-auto aspect-[4/5] object-cover rounded-sm shadow-2xl"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute bottom-10 right-0 w-3/5 z-20 border-8 border-white bg-white"
            >
              <img 
                src="https://images.unsplash.com/photo-1541888081643-eb31df25fec4?q=80&w=2940&auto=format&fit=crop" 
                alt="Construction Site" 
                className="w-full h-auto aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-primary/20" />
            </motion.div>

            {/* Experience Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute top-10 -right-4 md:-right-10 z-30 bg-primary text-white p-6 rounded-sm shadow-xl flex flex-col items-center"
            >
              <span className="text-5xl font-serif font-bold text-accent">25+</span>
              <span className="text-sm uppercase tracking-widest font-semibold mt-2 text-center">Years of<br/>Excellence</span>
            </motion.div>
          </div>

          {/* Right: Content */}
          <div>
            <SectionHeading 
              title="A Legacy of Engineering Excellence Since 2001" 
              subtitle="About The Company"
            />
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-lg text-secondary mb-6 leading-relaxed">
                VM Engineers & Contractors is a premier civil engineering and construction organization, recognized for delivering monumental infrastructure projects, commercial developments, and industrial facilities across India.
              </p>
              <p className="text-lg text-secondary mb-10 leading-relaxed">
                With over two decades of robust industry experience, we operate at the highest echelons of corporate construction. Our commitment to structural integrity, world-class engineering, and timely execution has made us the trusted partner for large-scale enterprise projects.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-text font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-6 pt-6 border-t border-gray-200">
                <div className="w-16 h-16 rounded-full bg-background border border-gray-300 flex items-center justify-center overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2787&auto=format&fit=crop" 
                    alt="Director" 
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-xl text-primary">Mr Mahhendra Anpat</h4>
                  <p className="text-sm text-secondary uppercase tracking-widest font-semibold mt-1">Managing Director</p>
                </div>
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Signature_of_John_Hancock.svg" 
                  alt="Signature" 
                  className="h-12 ml-auto opacity-40"
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
