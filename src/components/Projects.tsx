import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Corporate Towers',
      category: 'Commercial Buildings',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2940&auto=format&fit=crop',
      size: 'large'
    },
    {
      title: 'National Highway Expansion',
      category: 'Infrastructure',
      image: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?q=80&w=2787&auto=format&fit=crop',
      size: 'medium'
    },
    {
      title: 'Steel Manufacturing Plant',
      category: 'Industrial Facilities',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2940&auto=format&fit=crop',
      size: 'medium'
    },
    {
      title: 'Luxury Township',
      category: 'Residential Projects',
      image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=2940&auto=format&fit=crop',
      size: 'medium'
    },
    {
      title: 'Metro Rail Viaduct',
      category: 'Infrastructure',
      image: 'https://images.unsplash.com/photo-1516147614051-76679234b4c7?q=80&w=2940&auto=format&fit=crop',
      size: 'medium'
    },
    {
      title: 'Global Tech Park',
      category: 'Commercial Developments',
      image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2940&auto=format&fit=crop',
      size: 'large'
    }
  ];

  return (
    <section id="projects" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SectionHeading 
          title="Featured Mega Projects" 
          subtitle="Our Portfolio"
        />
        <motion.button 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-primary mb-16 pb-2 border-b-2 border-primary hover:text-accent hover:border-accent transition-colors shrink-0"
        >
          View All Projects
          <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-sm cursor-pointer ${
                project.size === 'large' ? 'md:col-span-2 lg:col-span-2 aspect-[16/9] md:aspect-auto' : 'aspect-[4/3] md:aspect-[4/5]'
              }`}
            >
              <div className="absolute inset-0 bg-primary/20 z-10 transition-colors duration-500 group-hover:bg-primary/60" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-accent text-xs font-bold tracking-[0.2em] uppercase mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
                    {project.title}
                  </h3>
                  <div className="w-12 h-1 bg-accent mb-4" />
                  <button className="text-white text-sm flex items-center gap-2 hover:text-accent transition-colors">
                    View Details <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
