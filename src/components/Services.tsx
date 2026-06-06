import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { 
  Building, Factory, Landmark, Home, 
  Map, Ruler, Briefcase, Hammer, 
  Settings, PenTool, LayoutDashboard, Compass
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    { title: 'Civil Engineering Services', icon: Ruler, desc: 'Advanced structural design, planning, and civil engineering solutions for massive infrastructures.' },
    { title: 'Building Construction', icon: Building, desc: 'End-to-end execution of high-rise buildings, commercial towers, and corporate offices.' },
    { title: 'Industrial Construction', icon: Factory, desc: 'Large-scale manufacturing facilities, warehouses, and industrial plants built to global standards.' },
    { title: 'Commercial Projects', icon: Landmark, desc: 'Premium retail spaces, IT parks, and business centers crafted with architectural finesse.' },
    { title: 'Residential Development', icon: Home, desc: 'Ultra-luxury residential complexes and townships designed for modern living.' },
    { title: 'Infrastructure Projects', icon: Map, desc: 'Roads, bridges, and urban development initiatives driving national growth.' },
    { title: 'Structural Engineering', icon: Compass, desc: 'Robust structural analysis and design ensuring safety, stability, and longevity.' },
    { title: 'Project Management', icon: Briefcase, desc: 'Comprehensive oversight, timeline management, and quality control from inception to delivery.' },
    { title: 'Turnkey Contracting', icon: LayoutDashboard, desc: 'Single-point responsibility encompassing design, procurement, and seamless execution.' },
    { title: 'Site Development', icon: Settings, desc: 'Earthwork, leveling, and complete site preparation for mega construction projects.' },
    { title: 'Renovation & Upgradation', icon: Hammer, desc: 'Strategic retrofitting and modernization of existing commercial and industrial assets.' },
    { title: 'Engineering Consultancy', icon: PenTool, desc: 'Expert advisory, feasibility studies, and technical consulting for complex endeavors.' },
  ];

  return (
    <section id="services" className="py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading 
          title="Our Core Competencies" 
          subtitle="Enterprise Solutions"
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-white p-8 rounded-sm border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Hover Background Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-[3] group-hover:bg-primary z-0" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-background group-hover:bg-white/10 flex items-center justify-center rounded-sm mb-6 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-500" />
                  </div>
                  
                  <h3 className="text-xl font-serif font-bold text-primary mb-4 group-hover:text-white transition-colors duration-500">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-secondary leading-relaxed group-hover:text-white/80 transition-colors duration-500">
                    {service.desc}
                  </p>
                </div>
                
                {/* Bottom Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-accent transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
