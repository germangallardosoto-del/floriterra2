import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sprout, ShieldCheck } from 'lucide-react';

export default function AboutUs() {
  const values = [
    { icon: <Heart size={24} />, title: 'Pasión por lo Verde', desc: 'Amamos lo que hacemos y cuidamos cada planta como si fuera nuestra.' },
    { icon: <Sprout size={24} />, title: 'Sostenibilidad', desc: 'Promovemos métodos de cultivo respetuosos con el medio ambiente.' },
    { icon: <ShieldCheck size={24} />, title: 'Calidad Garantizada', desc: 'Solo ofrecemos especies sanas y listas para su nuevo hogar.' }
  ];

  return (
    <section id="nosotros" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-24 opacity-5 -rotate-12 pointer-events-none hidden lg:block text-dark-green">
            <Sprout size={400} />
        </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-[4rem] overflow-hidden shadow-xl"
            >
              <img 
                src="/src/components/IMG_3987__91520.jpg" 
                alt="Nuestro vivero" 
                className="w-full h-full object-cover aspect-square"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-0.5 w-8 bg-dark-green rounded-full" />
              <span className="text-dark-green font-semibold tracking-widest uppercase text-xs">Sobre Nosotros</span>
            </div>
            <h2 className="serif text-5xl lg:text-6xl text-dark-green mb-8 leading-tight">
              Cultivando armonía <br /> 
              <span className="serif-italic font-light opacity-80">durante 40 años</span>
            </h2>
            <p className="text-muted mb-12 text-lg leading-relaxed font-light">
              Nuestra historia comenzó en 1986 en un pequeño rincón de Hijuelas. Hoy celebramos 40 años de trayectoria, dedicados con pasión a llevar la serenidad de la naturaleza a cada hogar con la misma dedicación del primer día.
            </p>

            <div className="space-y-8">
              {values.map((v, i) => (
                <div key={i} className="flex gap-6">
                  <div className="bg-bg p-4 rounded-2xl text-dark-green flex-shrink-0 border border-border">
                    {v.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-ink mb-1">{v.title}</h4>
                    <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
