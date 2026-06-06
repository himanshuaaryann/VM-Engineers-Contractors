import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Projects from './components/Projects';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import FoundersMessage from './components/FoundersMessage';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DemoLock from './components/DemoLock';

function App() {
  const [loading, setLoading] = useState(true);
  const [showDemoLock, setShowDemoLock] = useState(false);

  // Trigger demo lock when this section comes into view
  const { ref: triggerRef, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView && !loading) {
      // Small delay before showing the lock to allow user to see the section
      const timer = setTimeout(() => {
        setShowDemoLock(true);
        // Prevent scrolling once locked
        document.body.style.overflow = 'hidden';
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [inView, loading]);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0 h-screen overflow-hidden' : 'opacity-100'}`}>
        <Navbar />
        
        <main className={showDemoLock ? 'pointer-events-none' : ''}>
          <Hero />
          <TrustBar />
          <About />
          <Services />
          <WhyChooseUs />
          
          <div ref={triggerRef}>
            <Projects />
          </div>
          
          <Process />
          <Testimonials />
          <FoundersMessage />
          <Contact />
        </main>
        
        <Footer />
      </div>

      <DemoLock isVisible={showDemoLock} />
    </>
  );
}

export default App;
