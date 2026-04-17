import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    { icon: <Phone size={20} />, label: 'Teléfono', value: '272771', detail: 'Abierto de 8:00 a 15:00' },
    { icon: <Mail size={20} />, label: 'Email', value: 'hola@floriterra.com', detail: 'Respondemos en menos de 24h' },
    { icon: <MapPin size={20} />, label: 'Ubicación', value: 'Hijuelas', detail: 'Chile' },
    { icon: <Clock size={20} />, label: 'Horario', value: 'Lunes a Sábado', detail: '08:00 - 15:00' }
  ];

  return (
    <section id="contacto" className="py-24 px-6 bg-secondary text-ink">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <div>
            <span className="editorial-label">04. Contacto</span>
            <h2 className="serif text-5xl lg:text-6xl text-dark-green mb-8 leading-tight">
              ¿Tienes alguna duda <br />
              <span className="serif-italic font-light opacity-80">sobre tus plantas?</span>
            </h2>
            <p className="text-muted text-lg mb-12 max-w-md font-light">
              Estamos aquí para ayudarte a que tu rincón verde prospere. No dudes en consultarnos sobre cuidados, especies o diseños a medida.
            </p>

            <div className="grid sm:grid-cols-2 gap-10">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex flex-col gap-3">
                  <div className="text-accent">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-dark-green mb-1">{item.label}</h4>
                    <p className="text-ink font-medium">{item.value}</p>
                    <p className="text-xs text-muted mt-1 italic">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 rounded-[40px] shadow-sm border border-border"
          >
            <h3 className="serif text-2xl font-bold mb-8 text-dark-green">Escríbenos directamente</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2 block">Nombre</label>
                  <input 
                    type="text" 
                    placeholder="Tu nombre" 
                    className="w-full bg-bg border border-border rounded-xl p-4 text-sm focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2 block">Email</label>
                  <input 
                    type="email" 
                    placeholder="tu@email.com" 
                    className="w-full bg-bg border border-border rounded-xl p-4 text-sm focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2 block">Asunto</label>
                <select className="w-full bg-bg border border-border rounded-xl p-4 text-sm focus:outline-none focus:border-accent transition-colors appearance-none">
                  <option>Consulta de Cuidados</option>
                  <option>Información de Catálogo</option>
                  <option>Proyectos Personalizados</option>
                  <option>Otros</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-muted mb-2 block">Mensaje</label>
                <textarea 
                  rows={4}
                  placeholder="¿En qué podemos ayudarte?" 
                  className="w-full bg-bg border border-border rounded-xl p-4 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-dark-green text-white py-5 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-accent transition-all group">
                Enviar Mensaje
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
