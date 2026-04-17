import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/10 -z-10 rounded-l-[100px] hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="h-0.5 w-12 bg-dark-green rounded-full" />
            <span className="text-dark-green font-semibold tracking-widest uppercase text-xs">Vivero Boutique</span>
          </div>
          
          <h1 className="serif text-7xl lg:text-8xl leading-none text-dark-green mb-8">
            Naturaleza <br />
            <span className="serif-italic font-extralight text-6xl lg:text-7xl block mt-2 opacity-80">en tu hogar</span>
          </h1>
          
          <p className="text-muted text-lg max-w-md mb-10 leading-relaxed font-light">
            Descubre nuestra cuidada selección de plantas. Desde exóticas bellezas de interior hasta robustas compañeras de exterior.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('interior')}
              className="bg-dark-green text-white px-8 py-4 rounded-full flex items-center gap-3 hover:bg-opacity-90 transition-all font-medium group"
            >
              Ver Catálogo
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onNavigate('nosotros')}
              className="border-2 border-dark-green text-dark-green px-8 py-4 rounded-full font-medium hover:bg-dark-green/5 transition-all"
            >
              Saber más
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl">
            <img 
              src="/2023-09-10.jpg" 
              alt="Decorative plant" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating badge */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-[32px] shadow-xl flex items-center gap-4"
          >
            <div className="bg-accent/20 p-3 rounded-2xl text-primary">
              <Leaf size={24} />
            </div>
            <div>
              <p className="font-bold text-gray-800">+50 Especies</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Seleccionadas</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
