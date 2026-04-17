import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Settings, X, Plus, Trash2, Edit2, Save, Image as ImageIcon } from 'lucide-react';
import { plants as initialPlants, Plant } from '../plants';

export default function AdminPanel() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [plants, setPlants] = useState<Plant[]>(initialPlants);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Plant>>({});

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this should be handled by a secure backend
    // For this demo, we use a simple hardcoded password as requested
    if (password === 'admin123') {
      setIsAdmin(true);
      setError('');
    } else {
      setError('Contraseña incorrecta');
    }
  };

  const startEdit = (plant: Plant) => {
    setEditingId(plant.id);
    setEditForm(plant);
  };

  const saveEdit = () => {
    if (!editingId) return;
    setPlants(prev => prev.map(p => p.id === editingId ? { ...p, ...editForm } as Plant : p));
    setEditingId(null);
  };

  const deletePlant = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta planta?')) {
      setPlants(prev => prev.filter(p => p.id !== id));
    }
  };

  const addPlant = () => {
    const newPlant: Plant = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Nueva Planta',
      scientificName: 'Nombre Científico',
      category: 'interior',
      price: 0,
      description: 'Descripción de la planta',
      image: 'https://picsum.photos/seed/newplant/600/800'
    };
    setPlants([newPlant, ...plants]);
    startEdit(newPlant);
  };

  if (!isAdmin) {
    return (
      <section className="py-24 px-6 bg-white min-h-[60vh] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-bg p-10 rounded-[40px] shadow-xl border border-border"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-dark-green p-4 rounded-full text-white">
              <Lock size={32} />
            </div>
          </div>
          <h2 className="serif text-3xl text-center text-dark-green mb-8">Acceso Administrador</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="editorial-label">Contraseña</label>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Introduce la clave"
                className="w-full bg-white border border-border rounded-xl p-4 text-center focus:outline-none focus:border-accent"
              />
              {error && <p className="text-red-500 text-xs mt-2 text-center">{error}</p>}
            </div>
            <button className="w-full bg-dark-green text-white py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-accent transition-all">
              Entrar
            </button>
          </form>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="py-24 px-6 bg-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="editorial-label">Panel Gestión</span>
            <h2 className="serif text-5xl text-dark-green">Administración</h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={addPlant}
              className="bg-accent text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-dark-green transition-all"
            >
              <Plus size={20} />
              <span>Añadir Planta</span>
            </button>
            <button 
              onClick={() => setIsAdmin(false)}
              className="border border-dark-green text-dark-green px-6 py-3 rounded-full hover:bg-dark-green hover:text-white transition-all"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        <div className="grid gap-6">
          {plants.map(plant => (
            <div key={plant.id} className="bg-white p-6 rounded-3xl border border-border shadow-sm flex flex-col md:flex-row gap-6 items-center">
              <div className="w-24 h-24 rounded-2xl overflow-hidden bg-bg flex-shrink-0">
                <img src={plant.image} alt={plant.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow grid md:grid-cols-3 gap-6 w-full">
                {editingId === plant.id ? (
                  <>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-muted">Nombre</label>
                        <input 
                          value={editForm.name} 
                          onChange={e => setEditForm({...editForm, name: e.target.value})}
                          className="w-full border-b border-accent focus:outline-none p-1 text-sm"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-muted">Científico</label>
                        <input 
                          value={editForm.scientificName} 
                          onChange={e => setEditForm({...editForm, scientificName: e.target.value})}
                          className="w-full border-b border-accent focus:outline-none p-1 text-sm"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-muted">Ruta Imagen</label>
                        <div className="flex items-center gap-2">
                          <ImageIcon size={14} className="text-muted" />
                          <input 
                            value={editForm.image} 
                            onChange={e => setEditForm({...editForm, image: e.target.value})}
                            className="w-full border-b border-accent focus:outline-none p-1 text-sm font-mono text-[10px]"
                          />
                        </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                        <h4 className="font-bold text-dark-green">{plant.name}</h4>
                        <p className="text-xs italic text-muted">{plant.scientificName}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted line-clamp-2">{plant.description}</p>
                    </div>
                    <div className="text-[10px] items-center text-muted font-mono">{plant.image}</div>
                  </>
                )}
              </div>

              <div className="flex gap-2">
                {editingId === plant.id ? (
                  <button 
                    onClick={saveEdit}
                    className="p-3 bg-dark-green text-white rounded-full hover:bg-accent transition-all"
                  >
                    <Save size={18} />
                  </button>
                ) : (
                  <button 
                    onClick={() => startEdit(plant)}
                    className="p-3 bg-bg text-dark-green rounded-full hover:bg-accent hover:text-white transition-all border border-border"
                  >
                    <Edit2 size={18} />
                  </button>
                )}
                <button 
                   onClick={() => deletePlant(plant.id)}
                   className="p-3 bg-bg text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all border border-border"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white p-10 rounded-[40px] border border-border">
            <h3 className="serif text-2xl text-dark-green mb-6 flex items-center gap-3">
                <Settings size={24} />
                Configuración General
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                   <label className="editorial-label">Título del Sitio</label>
                   <input defaultValue="Floriterra" className="w-full border border-border rounded-xl p-4 text-sm" />
                </div>
                <div>
                   <label className="editorial-label">Dirección (Footer)</label>
                   <input defaultValue="Hijuelas, Chile" className="w-full border border-border rounded-xl p-4 text-sm" />
                </div>
            </div>
            <button className="mt-8 bg-dark-green text-white px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-accent transition-all">
                Guardar Cambios Globales
            </button>
        </div>
      </div>
    </section>
  );
}
