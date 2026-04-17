import React from 'react';
import { plants } from '../plants';
import PlantCard from './PlantCard';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

interface CatalogProps {
  category: 'interior' | 'exterior';
  onViewMore?: () => void;
  limit?: number;
}

export default function Catalog({ category, onViewMore, limit }: CatalogProps) {
  const filteredPlants = plants.filter(p => p.category === category);
  const displayPlants = limit ? filteredPlants.slice(0, limit) : filteredPlants;

  return (
    <section id={category} className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="h-0.5 w-8 bg-accent rounded-full" />
            <span className="text-accent font-semibold tracking-widest uppercase text-xs">Catálogo</span>
          </div>
          <h2 className="serif text-5xl lg:text-7xl text-dark-green capitalize font-normal leading-tight">
             Plantas de <br />
             <span className="serif-italic font-light opacity-80">{category}</span>
          </h2>
        </div>
        <div className="flex flex-col items-start md:items-end gap-6">
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed md:text-right">
            Seleccionadas por expertos para asegurar que florezcan en su entorno ideal. {category === 'interior' ? 'Transforma tu aire y tu espacio.' : 'Viste tu jardín o terraza con vida.'}
          </p>
          {onViewMore && (
            <button 
              onClick={onViewMore}
              className="flex items-center gap-2 text-dark-green font-bold uppercase text-xs tracking-widest hover:text-accent transition-colors group"
            >
              Ver Todas las de {category}
              <motion.div
                whileHover={{ scale: 1.2, rotate: 90 }}
                className="bg-dark-green text-white p-2 rounded-full"
              >
                <Plus size={16} />
              </motion.div>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {displayPlants.map((plant) => (
          <div key={plant.id}>
            <PlantCard plant={plant} />
          </div>
        ))}
      </div>
    </section>
  );
}
