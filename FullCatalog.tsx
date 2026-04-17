import React from 'react';
import { plants } from '../plants';
import PlantCard from './PlantCard';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

interface FullCatalogProps {
  category: 'interior' | 'exterior';
  onBack: () => void;
}

export default function FullCatalog({ category, onBack }: FullCatalogProps) {
  const filteredPlants = plants.filter(p => p.category === category);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen bg-bg pt-12 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-dark-green hover:text-accent transition-colors mb-12 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Volver a inicio</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-0.5 w-8 bg-accent rounded-full" />
              <span className="text-accent font-semibold tracking-widest uppercase text-xs">Catálogo Completo</span>
            </div>
            <h2 className="serif text-5xl lg:text-7xl text-dark-green capitalize font-normal leading-tight">
               Todas las plantas <br />
               <span className="serif-italic font-light opacity-80">{category}</span>
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
            Explora nuestra colección completa de {category}. Cada ejemplar ha sido seleccionado siguiendo los más altos estándares de calidad de Floriterra.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredPlants.map((plant) => (
            <motion.div 
              key={plant.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <PlantCard plant={plant} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
