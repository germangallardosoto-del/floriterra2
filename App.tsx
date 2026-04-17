import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FullCatalog from './components/FullCatalog';
import AdminPanel from './components/AdminPanel';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [fullView, setFullView] = useState<'interior' | 'exterior' | null>(null);
  const [isAdminView, setIsAdminView] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'admin') {
      setIsAdminView(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (isAdminView) {
      setIsAdminView(false);
    }

    if (fullView) {
      setFullView(null);
      // Give time for exit animation/render before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (sectionId === 'inicio') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Update active section on scroll
  useEffect(() => {
    if (fullView || isAdminView) return;

    const handleScroll = () => {
      const sections = ['inicio', 'interior', 'nosotros', 'contacto'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (section === 'inicio') {
           if (window.scrollY < 300) {
             setActiveSection('inicio');
             return;
           }
        } else if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [fullView, isAdminView]);

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
      
      <main className="pt-20 lg:pt-24">
        <AnimatePresence mode="wait">
          {!fullView ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div id="inicio">
                <Hero onNavigate={scrollToSection} />
              </div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div id="interior">
                  <Catalog 
                    category="interior" 
                    limit={4} 
                    onViewMore={() => {
                        setFullView('interior');
                        window.scrollTo({ top: 0, behavior: 'instant' });
                    }} 
                  />
                </div>

                <div id="nosotros">
                  <AboutUs />
                </div>

                <div id="contacto">
                  <Contact />
                </div>
              </motion.div>
            </motion.div>
          ) : isAdminView ? (
            <motion.div
              key="admin-panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminPanel />
            </motion.div>
          ) : (
            <motion.div
              key="full-catalog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <FullCatalog 
                category={fullView} 
                onBack={() => {
                  setFullView(null);
                  setTimeout(() => {
                     const element = document.getElementById(fullView);
                     if (element) element.scrollIntoView({ behavior: 'instant' });
                  }, 10);
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onAdminAccess={() => scrollToSection('admin')} />

      {/* Mini Floating CTA */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 bg-dark-green text-white p-4 rounded-full shadow-2xl z-40 hover:bg-accent transition-colors lg:hidden"
      >
        <Leaf size={24} />
      </motion.button>
    </div>
  );
}
