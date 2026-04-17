import React, { JSX } from 'react';
import { Heart, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { Plant } from '../plants';

interface PlantCardProps {
  plant: Plant;
}

export default function PlantCard({ plant }: PlantCardProps): JSX.Element {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden border border-border group"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={plant.image} 
          alt={plant.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="bg-white/80 backdrop-blur-sm p-2 rounded-full text-muted hover:text-red-500 hover:bg-white transition-all shadow-sm">
            <Heart size={18} />
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-black/80 to-transparent flex justify-center items-center">
            <button className="bg-white text-dark-green px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:bg-dark-green hover:text-white transition-colors">
              <Info size={14} />
              Ver Detalles
            </button>
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-2">
          <h3 className="serif text-xl font-bold text-ink">{plant.name}</h3>
          <p className="text-xs italic text-muted font-serif">{plant.scientificName}</p>
        </div>
        <p className="text-sm text-muted line-clamp-2 font-light leading-relaxed">
          {plant.description}
        </p>
      </div>
    </motion.div>
  );
}
