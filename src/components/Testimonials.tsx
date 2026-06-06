import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Rajiv Singhal',
      role: 'CEO, Apex Infrastructure Group',
      text: 'VM Engineers & Contractors demonstrated unparalleled professionalism during the construction of our 40-story commercial tower. Their adherence to safety and quality is unmatched in the Indian engineering sector.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=2787&auto=format&fit=crop'
    },
    {
      name: 'Sunita Mehta',
      role: 'Director, Urban Development Board',
      text: 'The successful completion of the metro viaduct project ahead of schedule is a testament to their exceptional project management capabilities. A highly reliable corporate partner for massive infrastructure initiatives.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2788&auto=format&fit=crop'
    },
    {
      name: 'Arun Desai',
      role: 'Managing Director, Desai Industries',
      text: 'Our state-of-the-art manufacturing facility required precise structural engineering. VM delivered flawless execution from ground-breaking to handover. Their enterprise-grade systems ensure complete peace of mind.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2940&auto=format&fit=crop'
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1541888081643-eb31df25fec4?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading 
          title="Endorsements of Excellence" 
          subtitle="Client Testimonials"
          centered
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-sm relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-white/10" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-8 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent"
                />
                <div>
                  <h5 className="text-white font-bold">{testimonial.name}</h5>
                  <p className="text-white/60 text-xs uppercase tracking-wider mt-1">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
