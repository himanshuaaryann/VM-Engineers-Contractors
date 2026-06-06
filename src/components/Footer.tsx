import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 border-2 border-accent flex items-center justify-center">
                <span className="font-serif font-bold text-xl text-accent leading-none">VM</span>
              </div>
              <div className="flex flex-col text-white">
                <span className="font-serif font-bold text-lg leading-none tracking-wide">
                  VM ENGINEERS
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-accent">
                  & Contractors
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Engineering Excellence. Construction Integrity. Shaping the future of India's infrastructure with world-class engineering solutions since 2001.
            </p>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Leadership Team</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Safety Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">Expertise</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-accent transition-colors">Civil Engineering</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Commercial Construction</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Industrial Facilities</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Infrastructure</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Project Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-sm text-white/60 mb-4">Subscribe to receive corporate updates and industry insights.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/10 border border-white/20 text-white px-4 py-2 text-sm w-full focus:outline-none focus:border-accent"
              />
              <button className="bg-accent text-primary px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-white transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} VM Engineers & Contractors. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-white/40 text-xs uppercase tracking-widest">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
