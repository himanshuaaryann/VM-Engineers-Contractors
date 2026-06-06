import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { MapPin, Phone, Mail, Building } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="Connect With Our Experts" 
          subtitle="Corporate Office"
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16">
          
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary text-white p-10 md:p-14 rounded-sm shadow-xl"
          >
            <h3 className="text-3xl font-serif font-bold mb-8">Headquarters</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <Building className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/60 mb-2 font-semibold">Company Name</h4>
                  <p className="text-lg font-medium">VM Engineers & Contractors</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/60 mb-2 font-semibold">Address</h4>
                  <p className="text-lg font-medium leading-relaxed">
                    Premium Corporate Park, Block A<br />
                    Bandra Kurla Complex (BKC)<br />
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/60 mb-2 font-semibold">Contact Numbers</h4>
                  <p className="text-lg font-medium">+91 22 6000 7000</p>
                  <p className="text-lg font-medium">+91 98000 00000</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-widest text-white/60 mb-2 font-semibold">Email Inquiry</h4>
                  <p className="text-lg font-medium">info@vmengineers.in</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form / Map Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col"
          >
            <div className="bg-white p-10 border border-gray-200 rounded-sm shadow-sm flex-1">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Request a Consultation</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">First Name</label>
                    <input type="text" className="w-full bg-background border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Last Name</label>
                    <input type="text" className="w-full bg-background border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Email Address</label>
                    <input type="email" className="w-full bg-background border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Company / Organization</label>
                    <input type="text" className="w-full bg-background border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">Project Details</label>
                  <textarea rows={4} className="w-full bg-background border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                </div>

                <button className="w-full bg-primary text-white py-4 font-semibold tracking-widest uppercase hover:bg-accent transition-colors">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
